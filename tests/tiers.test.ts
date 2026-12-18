import { test } from "node:test";
import assert from "node:assert/strict";
import { TIERS, QUESTIONS } from "../lib/data";
import { UNDERGROUND_ANSWERS } from "../lib/slang-bank";
import {
  evaluate,
  resultTier,
  restore,
  newGame,
  dailyQuestions,
  type Result,
} from "../lib/game";
import { recognize as recognizeV3 } from "../lib/recognition-v3";
test("exactly four destinations with requested values and no scored city", () => {
  assert.deepEqual(
    TIERS.map((t) => [t.name, t.points]),
    [
      ["Subway", 20],
      ["Caves", 50],
      ["Trenches", 85],
      ["The Underground", 100],
    ],
  );
});
test("one canonical Underground answer per prompt; its aliases inherit 100", () => {
  for (const q of QUESTIONS) {
    const top = q.answers.filter((a) => a.tier === 4);
    assert.equal(top.length, 1, q.id);
    assert.equal(top[0].canonical, UNDERGROUND_ANSWERS[q.id]);
    for (const input of [top[0].canonical, ...top[0].aliases]) {
      const result = evaluate(q.id, input);
      assert.equal(result.points, 100, input);
      assert.equal(result.tier, 4);
      assert.equal(result.recognitionVersion, 12);
    }
    for (const a of q.answers.filter((a) => a.tier !== 4))
      assert.ok([20, 50, 85].includes(a.points));
  }
});
test("legacy results safely map to four visible levels without changing earned scores", () => {
  const base = {
    questionId: "money",
    answer: "guap",
    canonical: "guap",
    points: 50,
    timedOut: false,
    recognitionVersion: 3 as const,
  };
  assert.equal(resultTier({ ...base, tier: 3 }), 2);
  assert.equal(resultTier({ ...base, tier: 4 }), 3);
  assert.equal(resultTier({ ...base, tier: 5 }), 4);
  assert.equal(resultTier({ ...base, tier: 4, recognitionVersion: 4 }), 4);
});
test("version 3 saved results retain their original five-tier scoring", () => {
  const date = "2026-11-04";
  const q = dailyQuestions(date)[0];
  const previous = recognizeV3(q.id, q.answers[0].canonical)!.answer;
  const result: Result = {
    questionId: q.id,
    answer: previous.canonical,
    canonical: previous.canonical,
    tier: previous.tier,
    points: previous.points,
    timedOut: false,
    recognitionVersion: 3,
  };
  const state = { ...newGame(date, 1000), phase: "reveal", results: [result] };
  const restored = restore(JSON.stringify(state), date);
  assert.ok(restored);
  assert.equal(restored.results[0].points, previous.points);
  assert.equal(restored.results[0].recognitionVersion, 3);
});

test("familiar phrases score below Underground and saved version 4 scores survive", () => {
  const cases = [
    ["angry", "crashing out", "spitting feathers"],
    ["friend", "ride or die", "woadie"],
    ["talking", "spill the tea", "chew the rag"],
    ["embarrassing", "walk of shame", "shame job"],
  ];
  for (const [questionId, input, promoted] of cases) {
    let day = Date.parse("2026-11-01");
    while (
      dailyQuestions(new Date(day).toISOString().slice(0, 10))[0].id !==
      questionId
    )
      day += 86_400_000;
    const date = new Date(day).toISOString().slice(0, 10);
    const current = evaluate(questionId, input);
    assert.equal(current.points, questionId === "embarrassing" ? 50 : 20);
    for (const [answer, tier, points] of [
      [current, 4, 100],
      [evaluate(questionId, promoted), 3, 85],
    ] as const) {
      const saved = { ...answer, tier, points, recognitionVersion: 4 };
      const state = {
        ...newGame(date, 1000),
        phase: "reveal",
        results: [saved],
      };
      assert.deepEqual(restore(JSON.stringify(state), date)?.results, [saved]);
    }
  }
});

test("expanded words score in new rounds and old rounds use their original bank", () => {
  const date = "2026-11-04";
  const question = dailyQuestions(date)[0];
  const original = evaluate(question.id, question.answers[0].canonical);
  const saved = { ...original, recognitionVersion: 5 as const };
  const state = { ...newGame(date, 1000), phase: "reveal", results: [saved] };
  assert.deepEqual(restore(JSON.stringify(state), date)?.results, [saved]);

  const expanded = evaluate(question.id, question.answers.at(-1)!.canonical);
  assert.ok(expanded.points > 0);
  assert.equal(expanded.recognitionVersion, 12);
  const incorrectVersion = { ...expanded, recognitionVersion: 5 as const };
  assert.equal(
    restore(JSON.stringify({ ...state, results: [incorrectVersion] }), date),
    null,
  );
});

test("rarity review preserves saved points for both promoted and demoted answers", () => {
  const date = Array.from(
    { length: 30 },
    (_, i) => `2026-11-${String(i + 1).padStart(2, "0")}`,
  ).find((day) => dailyQuestions(day)[0].id === "leaving")!;
  const cases = [
    ["absquatulate", 4, 100, 3, 85],
    ["smoke bomb", 3, 85, 4, 100],
  ] as const;
  for (const [answer, tier, points, previousTier, previousPoints] of cases) {
    const result = evaluate("leaving", answer);
    assert.equal(result.tier, tier);
    assert.equal(result.points, points);
    const saved = {
      ...result,
      recognitionVersion: 6 as const,
      tier: previousTier,
      points: previousPoints,
    };
    const state = { ...newGame(date, 1000), phase: "reveal", results: [saved] };
    assert.deepEqual(restore(JSON.stringify(state), date)?.results, [saved]);
  }
});

test("new regional words score with their aliases while version 7 keeps its bank", () => {
  const date = Array.from(
    { length: 30 },
    (_, i) => `2026-11-${String(i + 1).padStart(2, "0")}`,
  ).find((day) => dailyQuestions(day)[0].id === "money")!;
  const original = {
    ...evaluate("money", "bucks"),
    recognitionVersion: 7 as const,
  };
  const state = {
    ...newGame(date, 1000),
    phase: "reveal",
    results: [original],
  };
  assert.deepEqual(restore(JSON.stringify(state), date)?.results, [original]);

  const regional = evaluate("money", "motser");
  assert.equal(regional.canonical, "motza");
  assert.equal(regional.points, 85);
  assert.equal(regional.recognitionVersion, 12);
  assert.deepEqual(
    restore(JSON.stringify({ ...state, results: [regional] }), date)?.results,
    [regional],
  );
  assert.equal(
    restore(
      JSON.stringify({
        ...state,
        results: [{ ...regional, recognitionVersion: 7 }],
      }),
      date,
    ),
    null,
  );
});

test("coverage review scores new answers and preserves removed answers in saved rounds", () => {
  assert.equal(evaluate("money", "smackers").points, 85);
  assert.equal(evaluate("partying", "afterparty").points, 20);
  assert.equal(evaluate("rich", "motion").points, 20);
  assert.equal(evaluate("rich", "bag getter").points, 20);
  assert.equal(evaluate("poor", "not a brass farthing").points, 85);
  assert.equal(evaluate("poor", "brass farthing").points, 0);
  assert.equal(evaluate("talking", "rizz").points, 0);

  const date = Array.from(
    { length: 30 },
    (_, i) => `2026-11-${String(i + 1).padStart(2, "0")}`,
  ).find((day) => dailyQuestions(day)[0].id === "talking")!;
  const result = {
    questionId: "talking",
    answer: "rizz",
    canonical: "rizz",
    tier: 1,
    points: 20,
    timedOut: false,
    recognitionVersion: 8,
  };
  const state = { ...newGame(date, 1000), phase: "reveal", results: [result] };
  assert.deepEqual(restore(JSON.stringify(state), date)?.results, [result]);
});

test("word review aliases inherit their tier and older scores retain their vocabulary version", () => {
  assert.equal(evaluate("rich", "got motion").points, 20);
  assert.equal(evaluate("fast", "like a dose of the salts").points, 100);

  const date = Array.from(
    { length: 30 },
    (_, i) => `2026-11-${String(i + 1).padStart(2, "0")}`,
  ).find((day) => dailyQuestions(day)[0].id === "rich")!;
  const original = { ...evaluate("rich", "motion"), recognitionVersion: 10 };
  const state = {
    ...newGame(date, 1000),
    phase: "reveal",
    results: [original],
  };
  assert.deepEqual(restore(JSON.stringify(state), date)?.results, [original]);
});
