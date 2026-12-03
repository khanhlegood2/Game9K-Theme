import { notFound } from "next/navigation";
import { GameDetail } from "@/components/GameDetail";
import { getGame, games } from "@/lib/catalog";
import { shouldRetainGameDetail } from "@/lib/retainedDetails";

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export default async function GameDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  // The two GPU-heavy details are rendered by the persistent root layout.
  // Keep a measurable route-level node so Next.js can reset scroll normally.
  if (shouldRetainGameDetail(game)) {
    return <div aria-hidden="true" data-detail-scroll-anchor style={{ height: 1, marginBottom: -1 }} />;
  }
  return <GameDetail game={game} />;
}
