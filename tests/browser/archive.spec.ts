import { expect, test } from "@playwright/test";
import { dailyQuestions, newGame, utcDate } from "../../lib/game";

test("Unlimited opens past puzzles and archive replays never change daily saves", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const date = "2026-01-02";
  const dailySave = JSON.stringify(newGame(date, Date.parse(date)));
  await page.addInitScript(
    ({ date, dailySave }) => {
      localStorage.setItem(`slangillion:v1:${date}`, dailySave);
    },
    { date, dailySave },
  );

  await page.goto("/");
  await page.getByRole("link", { name: "Unlock Unlimited" }).click();
  await expect(
    page.getByRole("heading", { name: "Slangillion Unlimited" }),
  ).toBeVisible();
  const elapsedDays =
    (Date.parse(utcDate()) - Date.UTC(2026, 0, 1)) / 86_400_000;
  const oldestPage = Math.ceil(elapsedDays / 30);
  await page.goto(`/unlimited?page=${oldestPage}`);
  await expect(page.getByRole("link", { name: /Puzzle #001/ })).toBeVisible();
  const dayTwoPage = Math.ceil((elapsedDays - 1) / 30);
  if (dayTwoPage !== oldestPage)
    await page.goto(`/unlimited?page=${dayTwoPage}`);
  await page.getByRole("link", { name: /Puzzle #002/ }).click();
  await page.getByRole("button", { name: "Play archived puzzle" }).click();
  const questions = dailyQuestions(date);
  for (const [index, question] of questions.entries()) {
    await expect(
      page.getByRole("heading", { name: question.label, exact: true }),
    ).toBeVisible();
    const answer = question.answers.find((entry) => entry.tier === 1)!;
    await page.getByLabel("Your slang expression").fill(answer.canonical);
    await page.getByLabel("Your slang expression").press("Enter");
    await page
      .getByRole("button", {
        name: index === 6 ? "See my results" : "Next round",
      })
      .click();
  }
  await expect(page.locator(".final-score")).toContainText("140");
  await expect(page.getByRole("region", { name: "Daily stats" })).toHaveCount(
    0,
  );
  expect(
    await page.evaluate(
      (date) => localStorage.getItem(`slangillion:v1:${date}`),
      date,
    ),
  ).toBe(dailySave);
  await page.getByRole("link", { name: "Back to archive" }).click();
  await expect(
    page.getByRole("heading", { name: "Slangillion Unlimited" }),
  ).toBeVisible();
  expect((await page.goto(`/unlimited/${utcDate()}`))?.status()).toBe(404);
  expect((await page.goto("/unlimited/2026-02-30"))?.status()).toBe(404);
});

test("the expanded daily rotation plays through a new prompt and saves its tier", async ({
  page,
}) => {
  const date = "2027-01-06";
  await page.clock.install({ time: new Date(`${date}T12:00:00Z`) });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Play Daily" }).click();

  for (const [index, question] of dailyQuestions(date).entries()) {
    await expect(
      page.getByRole("heading", { name: question.label, exact: true }),
    ).toBeVisible();
    const answer =
      question.id === "fast"
        ? "like a dose of salts"
        : question.answers.find((entry) => entry.tier === 1)!.canonical;
    await page.getByLabel("Your slang expression").fill(answer);
    await page.getByLabel("Your slang expression").press("Enter");
    await page
      .getByRole("button", {
        name: index === 6 ? "See my results" : "Next round",
      })
      .click();
  }
  await expect(page.locator(".final-score")).toContainText("220");
  await expect(
    page.locator(".result-list").getByText("like a dose of salts"),
  ).toBeVisible();
});
