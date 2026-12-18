import { test, expect } from "@playwright/test";
import {
  newGame,
  dailyQuestions,
  submit,
  advance,
  type GameState,
  type Result,
} from "../../lib/game";
import { QUESTIONS as V3_QUESTIONS } from "../../lib/data-v3";
test("results have four destinations with requested points and no scored city", async ({
  page,
}) => {
  const date = new Date().toISOString().slice(0, 10);
  let state = newGame(date);
  for (const [i, q] of dailyQuestions(date).entries()) {
    state = advance(
      submit(
        state,
        q.answers.find((a) => a.tier === (i % 4) + 1)!.canonical,
        state.deadline - 1,
      ),
    );
  }
  await page.addInitScript(
    (state) =>
      localStorage.setItem(
        `slangillion:v1:${state.date}`,
        JSON.stringify(state),
      ),
    state,
  );
  await page.goto("/");
  await page.getByRole("button", { name: "VIEW RESULTS" }).click();
  await expect(page.locator(".distribution>div")).toHaveCount(4);
  await expect(page.locator(".final-score")).toContainText("410");
  const curve = page.getByRole("region", { name: "99th percentile" });
  await expect(
    curve.getByRole("heading", { name: "99th percentile" }),
  ).toBeVisible();
  await expect(
    curve.getByText("Your score on the curve · 410 points"),
  ).toBeVisible();
  const plot = await curve.locator(".score-curve-plot").boundingBox();
  const marker = await curve.locator(".score-curve-marker").boundingBox();
  expect(plot).not.toBeNull();
  expect(marker).not.toBeNull();
  const markerCenter = marker!.x + marker!.width / 2;
  expect((markerCenter - plot!.x) / plot!.width).toBeCloseTo(410 / 700, 2);
  await curve.getByText("Points-to-percentile chart", { exact: true }).click();
  await expect(
    curve.getByRole("row", { name: "400 99th percentile" }),
  ).toBeVisible();
  await expect(page.getByText("Street Level", { exact: true })).toHaveCount(0);
  await expect(page.locator(".distribution")).toContainText("Caves");
  await expect(page.locator(".distribution")).toContainText("Trenches");
});
test("old five-tier saved games render safely with original total and four visible levels", async ({
  page,
}) => {
  const date = new Date().toISOString().slice(0, 10);
  let state: GameState = newGame(date);
  for (const q of dailyQuestions(date)) {
    const answer = V3_QUESTIONS.find((old) => old.id === q.id)!.answers.find(
      (a) => a.tier === 5,
    )!;
    const r: Result = {
      questionId: q.id,
      answer: answer.canonical,
      canonical: answer.canonical,
      tier: answer.tier,
      points: answer.points,
      timedOut: false,
      recognitionVersion: 3,
    };
    state = advance({
      ...state,
      phase: "reveal",
      results: [...state.results, r],
    });
  }
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(
    (state) =>
      localStorage.setItem(
        `slangillion:v1:${state.date}`,
        JSON.stringify(state),
      ),
    state,
  );
  await page.goto("/");
  await page.getByRole("button", { name: "VIEW RESULTS" }).click();
  await expect(page.locator(".final-score")).toContainText("700");
  await expect(
    page.getByRole("heading", { name: "Above the 99th percentile" }),
  ).toBeVisible();
  await expect(
    page.getByText("Your score on the curve · 700 points"),
  ).toBeVisible();
  await expect(page.locator(".distribution>div")).toHaveCount(4);
  await expect(page.locator(".result-list")).toContainText("The Underground");
  expect(errors).toEqual([]);
});

test("completed dailies appear in history and count toward a UTC streak without replay", async ({
  page,
}) => {
  const today = "2026-11-05";
  await page.clock.install({ time: new Date(`${today}T12:00:00Z`) });
  const games = ["2026-11-01", "2026-11-03", "2026-11-04", today].map(
    (date) => {
      const time = Date.parse(`${date}T12:00:00Z`);
      let state = newGame(date, time);
      for (const question of dailyQuestions(date))
        state = advance(
          submit(
            state,
            question.answers.find((a) => a.tier === 1)!.canonical,
            time,
          ),
          time,
        );
      return state;
    },
  );
  games.push(newGame("2026-11-02", Date.parse("2026-11-02T12:00:00Z")));
  await page.addInitScript((states) => {
    for (const state of states)
      localStorage.setItem(
        `slangillion:v1:${state.date}`,
        JSON.stringify(state),
      );
  }, games);
  await page.goto("/");
  const stats = page.getByRole("region", { name: "Daily stats" });
  await expect(stats.getByText("3 days")).toHaveCount(2);
  await stats.getByText("Score history", { exact: true }).click();
  await expect(stats.getByRole("row")).toHaveCount(5);
  await expect(
    stats.getByRole("row", { name: "Nov 5, 2026 140/700" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "View results" }).click();
  await expect(stats.getByText("3 days")).toHaveCount(2);
  await expect(page.getByRole("button", { name: "Play daily" })).toHaveCount(0);
  await expect(page.locator(".final-score")).toContainText("140");
});
