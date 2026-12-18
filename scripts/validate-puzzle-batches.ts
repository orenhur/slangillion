import assert from "node:assert/strict";
import { FIRST_PUZZLE_DATE, PUZZLE_DAY_MS } from "../lib/daily-puzzles";
import { QUESTIONS, TIERS } from "../lib/data";
import {
  advance,
  challengeNumber,
  dailyQuestions,
  newGame,
  restore,
  submit,
  total,
  utcDate,
} from "../lib/game";
import { recognize } from "../lib/recognition";
import { MAX_DAILY_SCORE } from "../lib/score-percentile";

const [start = FIRST_PUZZLE_DATE, count = "52"] = process.argv.slice(2);
const firstDay = Date.parse(start);
const batches = Number(count);
assert.ok(
  Number.isFinite(firstDay) &&
    start === utcDate(firstDay) &&
    start >= FIRST_PUZZLE_DATE,
  "Start date must be a valid YYYY-MM-DD on or after puzzle #001.",
);
assert.ok(
  Number.isSafeInteger(batches) && batches > 0,
  "Batch count must be a positive integer.",
);

for (const question of QUESTIONS) {
  for (const [tier, scoring] of TIERS.entries()) {
    const answers = question.answers.filter(
      (answer) => answer.tier === tier + 1,
    );
    assert.ok(answers.length, `${question.id}: missing ${scoring.name}`);
    if (tier === 3) assert.equal(answers.length, 1, question.id);
    for (const answer of answers) {
      for (const expression of [answer.canonical, ...answer.aliases]) {
        const match = recognize(question.id, expression);
        assert.equal(match?.answer.canonical, answer.canonical, expression);
        assert.equal(match?.answer.points, scoring.points, expression);
      }
    }
  }
}

for (let batch = 0; batch < batches; batch++) {
  for (let day = 0; day < 7; day++) {
    const date = utcDate(firstDay + (batch * 7 + day) * PUZZLE_DAY_MS);
    const questions = dailyQuestions(date);
    assert.equal(questions.length, 7, date);
    assert.equal(new Set(questions.map(({ id }) => id)).size, 7, date);
    let game = newGame(date, 0);
    for (const question of questions) {
      const underground = question.answers.find((answer) => answer.tier === 4)!;
      game = advance(submit(game, underground.canonical, 0), 0);
    }
    assert.equal(game.phase, "complete", date);
    assert.equal(total(game), MAX_DAILY_SCORE, date);
    assert.deepEqual(restore(JSON.stringify(game), date), game, date);
    console.log(
      JSON.stringify({
        date,
        puzzle: challengeNumber(date),
        prompts: questions.map(({ id }) => id),
      }),
    );
  }
}
console.error(
  `Validated ${batches} batches, ${batches * 7} puzzles, and all registered vocabulary across ${QUESTIONS.length} prompts.`,
);
