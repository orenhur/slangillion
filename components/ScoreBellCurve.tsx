import type { CSSProperties } from "react";
import {
  benchmarkDensity,
  BENCHMARK_CENTER,
  MAX_DAILY_SCORE,
  percentileLabel,
  scorePercentile,
} from "@/lib/score-percentile";

const curve = Array.from({ length: 101 }, (_, percent) => {
  const density = benchmarkDensity((percent / 100) * MAX_DAILY_SCORE);
  return `${percent}% ${100 - density * 92}%`;
});
const outline = `polygon(0% 100%, ${curve.join(", ")}, 100% 100%)`;
const scoreReference = [
  0,
  50,
  100,
  150,
  BENCHMARK_CENTER,
  250,
  300,
  350,
  400,
  500,
  600,
  MAX_DAILY_SCORE,
];

export default function ScoreBellCurve({ points }: { points: number }) {
  const score = Math.max(0, Math.min(points, MAX_DAILY_SCORE));
  const percentile = percentileLabel(scorePercentile(score));
  const plotStyle = {
    "--score-x": `${(score / MAX_DAILY_SCORE) * 100}%`,
    "--score-y": `${100 - benchmarkDensity(score) * 92}%`,
  } as CSSProperties;

  return (
    <section className="score-curve" aria-labelledby="score-percentile">
      <p className="score-curve-label">Estimated percentile</p>
      <h2 id="score-percentile">{percentile}</h2>
      <div className="score-curve-chart" aria-hidden="true">
        <div className="score-curve-plot" style={plotStyle}>
          <div className="score-curve-fill" style={{ clipPath: outline }} />
          <span className="score-curve-marker" />
        </div>
        <div className="score-curve-axis">
          <span>0 pts</span>
          <span
            className="score-curve-center"
            style={{ left: `${(BENCHMARK_CENTER / MAX_DAILY_SCORE) * 100}%` }}
          >
            {BENCHMARK_CENTER} pts
          </span>
          <span>{MAX_DAILY_SCORE} pts</span>
        </div>
      </div>
      <p className="score-curve-legend">
        Your score on the curve · {score} points
      </p>
      <p className="score-curve-note">
        Estimated from a benchmark calibrated to put 400 points near the 99th
        percentile.
      </p>
      <details>
        <summary>Points-to-percentile chart</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">Points</th>
              <th scope="col">Estimated percentile</th>
            </tr>
          </thead>
          <tbody>
            {scoreReference.map((reference) => (
              <tr key={reference}>
                <td>{reference}</td>
                <td>{percentileLabel(scorePercentile(reference))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}
