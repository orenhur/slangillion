import Link from "next/link";
import { FIRST_PUZZLE_DATE, PUZZLE_DAY_MS } from "@/lib/daily-puzzles";
import { challengeNumber, utcDate } from "@/lib/game";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 30;
const dateLabel = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default async function UnlimitedPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page } = await searchParams;
  const todayStart = Date.parse(utcDate());
  const available = Math.max(
    0,
    (todayStart - Date.parse(FIRST_PUZZLE_DATE)) / PUZZLE_DAY_MS,
  );
  const lastPage = Math.max(1, Math.ceil(available / PAGE_SIZE));
  const requested = typeof page === "string" ? Number(page) : 1;
  const active = Number.isSafeInteger(requested)
    ? Math.max(1, Math.min(requested, lastPage))
    : 1;
  const offset = (active - 1) * PAGE_SIZE;
  const dates = Array.from(
    { length: Math.min(PAGE_SIZE, available - offset) },
    (_, index) => utcDate(todayStart - (offset + index + 1) * PUZZLE_DAY_MS),
  );

  return (
    <main className="site-shell archive-page">
      <Link className="text-button" href="/">
        Back to today’s puzzle
      </Link>
      <h1>Slangillion Unlimited</h1>
      <p>Replay past seven-prompt puzzles in the archive preview.</p>
      {dates.length ? (
        <ul className="archive-puzzles">
          {dates.map((date) => (
            <li key={date}>
              <Link href={`/unlimited/${date}`}>
                <strong>
                  Puzzle #{String(challengeNumber(date)).padStart(3, "0")}
                </strong>
                <time dateTime={date}>{dateLabel.format(new Date(date))}</time>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p>The first puzzle appears here after its daily window ends.</p>
      )}
      {lastPage > 1 && (
        <nav className="archive-pagination" aria-label="Archive pages">
          {active > 1 && (
            <Link href={`/unlimited?page=${active - 1}`}>Newer puzzles</Link>
          )}
          <span>
            Page {active} of {lastPage}
          </span>
          {active < lastPage && (
            <Link href={`/unlimited?page=${active + 1}`}>Older puzzles</Link>
          )}
        </nav>
      )}
    </main>
  );
}
