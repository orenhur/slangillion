import {
  dailyPromptIds,
  FIRST_PUZZLE_DATE,
  PUZZLE_DAY_MS,
} from "./daily-puzzles";
import { percentileLabel, scorePercentile } from "./score-percentile";
import { QUESTIONS, type Tier } from "./data";
import { QUESTIONS as LEGACY_QUESTIONS } from "./legacy-data";
import {
  CURRENT_BANK_VERSION,
  recognize,
  suggestCorrection,
  type BankVersion,
} from "./recognition";
import { recognize as recognizeV2 } from "./recognition-v2";
import { recognize as recognizeV3 } from "./recognition-v3";
import {
  PREVIOUS_UNDERGROUND_ANSWERS,
  PRE_RARITY_UNDERGROUND_ANSWERS,
  PRE_RARITY_TIERS,
} from "./slang-bank";
import { TIERS } from "./tiers";
export { normalize } from "./recognition";
export const ROUND_MS = 25_000;
export type Result = {
  questionId: string;
  answer: string;
  canonical: string | null;
  tier: Tier | 5 | null;
  points: number;
  timedOut: boolean;
  recognitionVersion?: 2 | 3 | 4 | BankVersion;
};
export type GameState = {
  version: 1 | 2;
  date: string;
  index: number;
  phase: "answer" | "reveal" | "complete";
  deadline: number;
  results: Result[];
};
export const utcDate = (now = Date.now()) =>
  new Date(now).toISOString().slice(0, 10);
export const challengeNumber = (date: string) =>
  Math.max(
    1,
    Math.floor(
      (Date.parse(date) - Date.parse(FIRST_PUZZLE_DATE)) / PUZZLE_DAY_MS,
    ) + 1,
  );
const questionsById = new Map(
  QUESTIONS.map((question) => [question.id, question]),
);

export function dailyQuestions(date: string) {
  return dailyPromptIds(date).map((id) => {
    const question = questionsById.get(id);
    if (!question) throw new Error(`Missing daily prompt: ${id}`);
    return question;
  });
}
function evaluateCurrentBank(
  questionId: string,
  input: string,
  timedOut: boolean,
  recognitionVersion: BankVersion,
): Result {
  const a = timedOut
    ? undefined
    : recognize(questionId, input, recognitionVersion)?.answer;
  const tier =
    recognitionVersion === 6 && a
      ? (PRE_RARITY_TIERS.get(`${questionId}:${a.canonical}`) ?? a.tier)
      : (a?.tier ?? null);
  return {
    questionId,
    answer: input.trim().slice(0, 80),
    canonical: a?.canonical ?? null,
    tier,
    points: tier ? TIERS[tier - 1].points : 0,
    timedOut,
    recognitionVersion,
  };
}
export function evaluate(
  questionId: string,
  input: string,
  timedOut = false,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, CURRENT_BANK_VERSION);
}
function evaluateV11(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, 11);
}
function evaluateV10(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, 10);
}
function evaluateV9(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, 9);
}
function evaluateV8(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, 8);
}
function evaluateV7(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, 7);
}
function evaluateV6(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, 6);
}
function evaluateV5(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  return evaluateCurrentBank(questionId, input, timedOut, 5);
}
function evaluateV4(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  const result = evaluateV5(questionId, input, timedOut);
  const previousTop = PREVIOUS_UNDERGROUND_ANSWERS[questionId];
  // Every newly promoted answer previously earned 85 points.
  const tier =
    result.canonical === previousTop
      ? 4
      : result.canonical === PRE_RARITY_UNDERGROUND_ANSWERS[questionId]
        ? 3
        : result.tier;
  return {
    ...result,
    tier,
    points: tier ? TIERS[tier - 1].points : 0,
    recognitionVersion: 4,
  };
}
function evaluateV2(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  const a = timedOut ? undefined : recognizeV2(questionId, input)?.answer;
  return {
    questionId,
    answer: input,
    canonical: a?.canonical ?? null,
    tier: a?.tier ?? null,
    points: a?.points ?? 0,
    timedOut,
    recognitionVersion: 2,
  };
}
function evaluateV3(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  const a = timedOut ? undefined : recognizeV3(questionId, input)?.answer;
  return {
    questionId,
    answer: input,
    canonical: a?.canonical ?? null,
    tier: a?.tier ?? null,
    points: a?.points ?? 0,
    timedOut,
    recognitionVersion: 3,
  };
}
export function resultTier(result: Result | undefined): Tier | null {
  if (!result?.tier) return null;
  if (
    result.recognitionVersion === 4 ||
    result.recognitionVersion === 5 ||
    result.recognitionVersion === 6 ||
    result.recognitionVersion === 7 ||
    result.recognitionVersion === 8 ||
    result.recognitionVersion === 9 ||
    result.recognitionVersion === 10 ||
    result.recognitionVersion === 11 ||
    result.recognitionVersion === CURRENT_BANK_VERSION
  )
    return result.tier as Tier;
  return result.tier <= 2
    ? 1
    : result.tier === 5
      ? 4
      : result.tier === 4
        ? 3
        : result.tier === 3
          ? 2
          : result.tier;
}
export function tierInfo(result: Result) {
  const tier = resultTier(result);
  return tier ? TIERS[tier - 1] : null;
}
// Original stored rounds are validated against their original editorial scores.
// They are never rescored or erased when the current bank changes.
function evaluateLegacy(
  questionId: string,
  input: string,
  timedOut: boolean,
): Result {
  const legacyNormalize = (s: string) =>
    s
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[’']/g, "")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .trim()
      .replace(/\s+/g, " ");
  const key = legacyNormalize(input);
  const a =
    timedOut || !key
      ? undefined
      : LEGACY_QUESTIONS.find((q) => q.id === questionId)?.answers.find((a) =>
          [a.canonical, ...a.variants].some((v) => legacyNormalize(v) === key),
        );
  return {
    questionId,
    answer: input,
    canonical: a?.canonical ?? null,
    tier: a?.tier ?? null,
    points: a?.points ?? 0,
    timedOut,
  };
}
export function newGame(date = utcDate(), now = Date.now()): GameState {
  return {
    version: 2,
    date,
    index: 0,
    phase: "answer",
    deadline: now + ROUND_MS,
    results: [],
  };
}
export function submit(
  state: GameState,
  input: string,
  now = Date.now(),
): GameState {
  if (state.phase !== "answer") return state;
  const result = evaluate(
    dailyQuestions(state.date)[state.index].id,
    input,
    now >= state.deadline,
  );
  if (
    !result.timedOut &&
    (!result.tier || suggestCorrection(result.questionId, input))
  )
    return state;
  return { ...state, phase: "reveal", results: [...state.results, result] };
}
export function advance(state: GameState, now = Date.now()): GameState {
  if (state.phase !== "reveal") return state;
  return state.index === 6
    ? { ...state, phase: "complete" }
    : {
        ...state,
        index: state.index + 1,
        phase: "answer",
        deadline: now + ROUND_MS,
      };
}
export function restore(raw: string | null, date: string): GameState | null {
  try {
    if (!raw) return null;
    const s = JSON.parse(raw) as GameState;
    if (
      (s.version !== 1 && s.version !== 2) ||
      s.date !== date ||
      !Number.isInteger(s.index) ||
      s.index < 0 ||
      s.index > 6 ||
      !["answer", "reveal", "complete"].includes(s.phase) ||
      !Number.isFinite(s.deadline) ||
      !Array.isArray(s.results) ||
      s.results.length !== (s.phase === "answer" ? s.index : s.index + 1) ||
      (s.phase === "complete" && s.index !== 6)
    )
      return null;
    const questions = dailyQuestions(date);
    for (const [i, r] of s.results.entries()) {
      if (
        typeof r.answer !== "string" ||
        typeof r.timedOut !== "boolean" ||
        r.questionId !== questions[i].id
      )
        return null;
      if (
        r.recognitionVersion !== undefined &&
        r.recognitionVersion !== 2 &&
        r.recognitionVersion !== 3 &&
        r.recognitionVersion !== 4 &&
        r.recognitionVersion !== 5 &&
        r.recognitionVersion !== 6 &&
        r.recognitionVersion !== 7 &&
        r.recognitionVersion !== 8 &&
        r.recognitionVersion !== 9 &&
        r.recognitionVersion !== 10 &&
        r.recognitionVersion !== 11 &&
        r.recognitionVersion !== CURRENT_BANK_VERSION
      )
        return null;
      const evaluator = {
        2: evaluateV2,
        3: evaluateV3,
        4: evaluateV4,
        5: evaluateV5,
        6: evaluateV6,
        7: evaluateV7,
        8: evaluateV8,
        9: evaluateV9,
        10: evaluateV10,
        11: evaluateV11,
        [CURRENT_BANK_VERSION]: evaluate,
      };
      const checked = (
        r.recognitionVersion === undefined
          ? evaluateLegacy
          : evaluator[r.recognitionVersion]
      )(r.questionId, r.answer, r.timedOut);
      if (r.recognitionVersion !== undefined && !r.timedOut && !checked.tier)
        return null;
      if (
        checked.points !== r.points ||
        checked.tier !== r.tier ||
        checked.canonical !== r.canonical
      )
        return null;
    }
    return s;
  } catch {
    return null;
  }
}
export const total = (s: GameState) =>
  s.results.reduce((sum, r) => sum + r.points, 0);
// Keep delayed events from rewinding a day's progress. On equal stages, storage
// is authoritative, except an active round must never gain a later deadline.
export function reconcileProgress(
  local: GameState | null,
  stored: GameState | null,
): GameState | null {
  if (!local) return stored;
  if (!stored || local.date !== stored.date) return local;
  const stage = (state: GameState) =>
    state.index * 2 +
    (state.phase === "answer" ? 0 : state.phase === "reveal" ? 1 : 2);
  if (stage(local) !== stage(stored))
    return stage(local) > stage(stored) ? local : stored;
  if (local.phase === "answer" && local.deadline < stored.deadline)
    return local;
  return JSON.stringify(local) === JSON.stringify(stored) ? local : stored;
}
export function shareText(s: GameState, url: string) {
  const icons = ["🩵", "💜", "🧡", "❤️"];
  const score = total(s);
  const percentile = percentileLabel(scorePercentile(score));
  return `SLANGILLION #${String(challengeNumber(s.date)).padStart(3, "0")}\nHow deep is your slang?\nScore: ${score}/700\nEstimated rank: ${percentile}\n${s.results
    .map((r) => {
      const tier = resultTier(r);
      return tier ? icons[tier - 1] : "⬛";
    })
    .join(" ")}\nCan you go deeper?\n${url}`;
}
