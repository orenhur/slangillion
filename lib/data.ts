import { NEXT_PROMPT_LABELS } from "./slang-bank-next-prompts";
import { NEW_PROMPT_LABELS } from "./slang-bank-new-prompts";
import { QUESTIONS as ORIGINAL_QUESTIONS } from "./legacy-data";
import {
  PRE_ARCHIVE_VOCABULARY_BANK,
  PRE_COVERAGE_BANK,
  PRE_EXPANSION_BANK,
  PRE_ONLINE_REVIEW_BANK,
  PRE_REGIONAL_BANK,
  PRE_WORD_REVIEW_BANK,
  SLANG_BANK,
} from "./slang-bank";
export { TIERS } from "./tiers";
export type { Tier } from "./tiers";
export type Answer = {
  canonical: string;
  variants: string[];
  aliases: string[];
  prompt: string;
  tier: import("./tiers").Tier;
  points: number;
  explanation: string;
  reviewStatus: "editorially-reviewed";
};
export type Question = { id: string; label: string; answers: Answer[] };
// Preserve the original category array order: the seeded daily shuffle is stable.
const buildQuestions = (
  bank: typeof SLANG_BANK,
  prompts: Pick<Question, "id" | "label">[] = ORIGINAL_QUESTIONS,
): Question[] =>
  prompts.map((q) => ({
    id: q.id,
    label: q.label,
    answers: bank
      .filter((a) => a.question === q.id)
      .map((a) => ({
        canonical: a.canonical,
        variants: a.aliases,
        aliases: a.aliases,
        prompt: a.question,
        tier: a.tier,
        points: a.points,
        explanation: a.explanation,
        reviewStatus: a.reviewStatus,
      })),
  }));

const currentPrompts = [
  ...ORIGINAL_QUESTIONS,
  ...Object.entries({ ...NEW_PROMPT_LABELS, ...NEXT_PROMPT_LABELS }).map(
    ([id, label]) => ({ id, label }),
  ),
];
export const QUESTIONS = buildQuestions(SLANG_BANK, currentPrompts);
export const PRE_WORD_REVIEW_QUESTIONS = buildQuestions(
  PRE_WORD_REVIEW_BANK,
  currentPrompts,
);
export const PRE_EXPANSION_QUESTIONS = buildQuestions(PRE_EXPANSION_BANK);
export const PRE_REGIONAL_QUESTIONS = buildQuestions(PRE_REGIONAL_BANK);
export const PRE_COVERAGE_QUESTIONS = buildQuestions(PRE_COVERAGE_BANK);
export const PRE_ARCHIVE_VOCABULARY_QUESTIONS = buildQuestions(
  PRE_ARCHIVE_VOCABULARY_BANK,
);
export const PRE_ONLINE_REVIEW_QUESTIONS = buildQuestions(
  PRE_ONLINE_REVIEW_BANK,
  currentPrompts,
);
