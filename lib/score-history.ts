export type DailyScore = { date: string; points: number };

const DAY_MS = 86_400_000;

export function scoreStreaks(history: DailyScore[], today: string) {
  let longest = 0;
  let consecutive = 0;
  let previousDay = -Infinity;
  for (const { date } of history) {
    const day = Date.parse(date);
    consecutive = day - previousDay === DAY_MS ? consecutive + 1 : 1;
    longest = Math.max(longest, consecutive);
    previousDay = day;
  }
  const daysSinceLast = Date.parse(today) - previousDay;
  return {
    current: daysSinceLast === 0 || daysSinceLast === DAY_MS ? consecutive : 0,
    longest,
  };
}
