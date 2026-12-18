import { scoreStreaks, type DailyScore } from "@/lib/score-history";
import { MAX_DAILY_SCORE } from "@/lib/score-percentile";

const dateLabel = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function DailyHistory({
  scores,
  today,
}: {
  scores: DailyScore[];
  today: string;
}) {
  const completed = scores.filter(({ date }) => date <= today);
  const streak = scoreStreaks(completed, today);

  return (
    <section className="daily-history" aria-label="Daily stats">
      <dl className="daily-streaks">
        <div>
          <dt>Current streak</dt>
          <dd>
            {streak.current} {streak.current === 1 ? "day" : "days"}
          </dd>
        </div>
        <div>
          <dt>Longest streak</dt>
          <dd>
            {streak.longest} {streak.longest === 1 ? "day" : "days"}
          </dd>
        </div>
      </dl>
      <details>
        <summary>Score history</summary>
        {completed.length ? (
          <table>
            <thead>
              <tr>
                <th scope="col">Daily puzzle</th>
                <th scope="col">Score</th>
              </tr>
            </thead>
            <tbody>
              {[...completed].reverse().map(({ date, points }) => (
                <tr key={date}>
                  <td>
                    <time dateTime={date}>
                      {dateLabel.format(new Date(date))}
                    </time>
                  </td>
                  <td>
                    {points}/{MAX_DAILY_SCORE}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>Finish a daily puzzle to start your history.</p>
        )}
        <p>
          Saved in this browser. Streaks follow the daily reset at 00:00 UTC.
        </p>
      </details>
    </section>
  );
}
