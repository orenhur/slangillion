import { reconcileProgress, restore, total, type GameState } from "./game";

export const storageKey = (date: string) => `slangillion:v1:${date}`;

export function readProgress(
  date: string,
  local: GameState | null = null,
): GameState | null {
  const current = local?.date === date ? local : null;
  try {
    return reconcileProgress(
      current,
      restore(localStorage.getItem(storageKey(date)), date),
    );
  } catch {
    return current;
  }
}

const dailyKey = /^slangillion:v1:(\d{4}-\d{2}-\d{2})$/;

export function isDailyStorageKey(key: string) {
  return dailyKey.test(key);
}

export function readScoreHistory(): import("./score-history").DailyScore[] {
  const history = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key) continue;
      const match = dailyKey.exec(key);
      if (!match) continue;
      const date = match[1];
      if (
        !Number.isFinite(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date
      )
        continue;
      const game = restore(localStorage.getItem(key), date);
      if (game?.phase === "complete")
        history.push({ date, points: total(game) });
    }
  } catch {
    // Storage can be unavailable even when a game is playable in this tab.
  }
  return history.sort((a, b) => a.date.localeCompare(b.date));
}
