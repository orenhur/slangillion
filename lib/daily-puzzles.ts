import { NEXT_PROMPT_LABELS } from "./slang-bank-next-prompts";
import { NEW_PROMPT_LABELS } from "./slang-bank-new-prompts";

// Keep this order stable so any previously played date can be reconstructed.
const promptPool = [
  "money",
  "friend",
  "attractive",
  "leaving",
  "lying",
  "excellent",
  "angry",
  "tired",
  "rich",
  "poor",
  "partying",
  "laughing",
  "talking",
  "showing off",
  "embarrassing",
] as const;

const expandedPool = [
  ...promptPool,
  ...(Object.keys(NEW_PROMPT_LABELS) as (keyof typeof NEW_PROMPT_LABELS)[]),
];
export const EXPANDED_PUZZLES_START = "2026-12-23";
const januaryPool = [
  ...expandedPool,
  ...(Object.keys(NEXT_PROMPT_LABELS) as (keyof typeof NEXT_PROMPT_LABELS)[]),
];
export const JANUARY_PUZZLES_START = "2027-01-06";
type PromptId = (typeof januaryPool)[number];
type PromptOrder = readonly [
  PromptId,
  PromptId,
  PromptId,
  PromptId,
  PromptId,
  PromptId,
  PromptId,
];

// Pin the next week's scheduled order so an archive can use these same rounds.
const scheduledPuzzles: Partial<Record<string, PromptOrder>> = {
  "2026-12-16": [
    "lying",
    "rich",
    "attractive",
    "excellent",
    "money",
    "poor",
    "angry",
  ],
  "2026-12-17": [
    "poor",
    "leaving",
    "laughing",
    "talking",
    "attractive",
    "tired",
    "friend",
  ],
  "2026-12-18": [
    "rich",
    "partying",
    "leaving",
    "talking",
    "tired",
    "angry",
    "embarrassing",
  ],
  "2026-12-19": [
    "friend",
    "money",
    "excellent",
    "tired",
    "laughing",
    "partying",
    "rich",
  ],
  "2026-12-20": [
    "leaving",
    "rich",
    "partying",
    "showing off",
    "friend",
    "lying",
    "excellent",
  ],
  "2026-12-21": [
    "rich",
    "attractive",
    "leaving",
    "laughing",
    "talking",
    "tired",
    "partying",
  ],
  "2026-12-22": [
    "embarrassing",
    "poor",
    "leaving",
    "talking",
    "excellent",
    "tired",
    "showing off",
  ],
  "2026-12-23": [
    "angry",
    "excellent",
    "attractive",
    "embarrassing",
    "tired",
    "friend",
    "drunk",
  ],
  "2026-12-24": [
    "angry",
    "money",
    "embarrassing",
    "excellent",
    "tired",
    "poor",
    "confused",
  ],
  "2026-12-25": [
    "lying",
    "attractive",
    "angry",
    "tired",
    "money",
    "friend",
    "easy",
  ],
  "2026-12-26": [
    "friend",
    "angry",
    "leaving",
    "embarrassing",
    "poor",
    "tired",
    "drunk",
  ],
  "2026-12-27": [
    "lying",
    "partying",
    "attractive",
    "angry",
    "embarrassing",
    "friend",
    "easy",
  ],
  "2026-12-28": [
    "leaving",
    "excellent",
    "friend",
    "lying",
    "attractive",
    "money",
    "confused",
  ],
  "2026-12-29": [
    "embarrassing",
    "excellent",
    "angry",
    "tired",
    "talking",
    "rich",
    "drunk",
  ],
  "2027-01-06": [
    "embarrassing",
    "lying",
    "friend",
    "excellent",
    "poor",
    "confused",
    "fast",
  ],
  "2027-01-07": [
    "lying",
    "attractive",
    "showing off",
    "confused",
    "money",
    "partying",
    "scared",
  ],
  "2027-01-08": [
    "friend",
    "leaving",
    "angry",
    "tired",
    "excellent",
    "attractive",
    "surprised",
  ],
  "2027-01-09": [
    "money",
    "drunk",
    "talking",
    "rich",
    "attractive",
    "confused",
    "scared",
  ],
  "2027-01-10": [
    "angry",
    "showing off",
    "money",
    "rich",
    "partying",
    "poor",
    "fast",
  ],
  "2027-01-11": [
    "rich",
    "partying",
    "confused",
    "excellent",
    "lying",
    "poor",
    "surprised",
  ],
  "2027-01-12": [
    "lying",
    "angry",
    "money",
    "partying",
    "attractive",
    "confused",
    "scared",
  ],
};

export function dailyPromptIds(date: string): readonly PromptId[] {
  const scheduled = scheduledPuzzles[date];
  if (scheduled) return scheduled;

  let seed = 2166136261;
  for (const c of date)
    seed = Math.imul(seed ^ c.charCodeAt(0), 16777619) >>> 0;
  const selectedPool =
    date >= JANUARY_PUZZLES_START
      ? januaryPool
      : date >= EXPANDED_PUZZLES_START
        ? expandedPool
        : promptPool;
  const pool = [...selectedPool];
  for (let i = pool.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 7);
}

export const FIRST_PUZZLE_DATE = "2026-01-01";
export const PUZZLE_DAY_MS = 86_400_000;

export function isArchivePuzzle(date: string, today: string) {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    date < FIRST_PUZZLE_DATE ||
    date >= today
  )
    return false;
  const milliseconds = Date.parse(date);
  return (
    Number.isFinite(milliseconds) &&
    new Date(milliseconds).toISOString().slice(0, 10) === date
  );
}
