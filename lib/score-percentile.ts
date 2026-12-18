export const MAX_DAILY_SCORE = 700;
// Editorial calibration: about 200 points at the middle and 400 at the 99th percentile.
export const BENCHMARK_CENTER = 200;
const BENCHMARK_SPREAD = 85;

export function benchmarkDensity(points: number) {
  const distance = (points - BENCHMARK_CENTER) / BENCHMARK_SPREAD;
  return Math.exp(-(distance ** 2) / 2);
}

// Integrate the bell curve over the playable range and normalize to 0–100.
const cumulativeDensity = [0];
for (let points = 1; points <= MAX_DAILY_SCORE; points++) {
  cumulativeDensity.push(
    cumulativeDensity[points - 1] +
      (benchmarkDensity(points - 1) + benchmarkDensity(points)) / 2,
  );
}
const totalDensity = cumulativeDensity[MAX_DAILY_SCORE];

export function scorePercentile(points: number) {
  const score = Math.min(MAX_DAILY_SCORE, Math.max(0, Math.round(points)));
  return Math.round((100 * cumulativeDensity[score]) / totalDensity);
}

export function percentileLabel(value: number) {
  if (value === 100) return "Above the 99th percentile";
  const lastTwo = value % 100;
  const suffix =
    lastTwo >= 11 && lastTwo <= 13
      ? "th"
      : ({ 1: "st", 2: "nd", 3: "rd" }[value % 10] ?? "th");
  return `${value}${suffix} percentile`;
}
