import { notFound } from "next/navigation";
import Game from "@/components/Game";
import { isArchivePuzzle } from "@/lib/daily-puzzles";
import { utcDate } from "@/lib/game";

export default async function ArchivedPuzzle({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  if (!isArchivePuzzle(date, utcDate())) notFound();
  return <Game key={date} archiveDate={date} />;
}
