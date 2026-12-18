import assert from "node:assert/strict";
import { test } from "node:test";
import { scoreStreaks } from "../lib/score-history";

test("a streak stays active through the next UTC daily and breaks after a missed day", () => {
  const scores = [
    { date: "2026-11-29", points: 400 },
    { date: "2026-11-30", points: 200 },
    { date: "2026-12-01", points: 0 },
  ];
  assert.deepEqual(scoreStreaks([], "2026-12-01"), { current: 0, longest: 0 });
  assert.deepEqual(scoreStreaks(scores, "2026-12-01"), {
    current: 3,
    longest: 3,
  });
  assert.deepEqual(scoreStreaks(scores, "2026-12-02"), {
    current: 3,
    longest: 3,
  });
  assert.deepEqual(scoreStreaks(scores, "2026-12-03"), {
    current: 0,
    longest: 3,
  });
  assert.deepEqual(
    scoreStreaks(
      [...scores, { date: "2026-12-03", points: 100 }],
      "2026-12-03",
    ),
    { current: 1, longest: 3 },
  );
});
