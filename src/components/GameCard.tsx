import Link from "next/link";
import type { GameConcept } from "@/lib/catalog";
import { AnatomyThumbnail } from "@/components/AnatomyThumbnail";

export function GameCard({ game, compact = false, hidden = false }: { game: GameConcept; compact?: boolean; hidden?: boolean }) {
  return (
    <article className={compact ? "game-card game-card-compact" : "game-card"} hidden={hidden}>
      <AnatomyThumbnail figure={game.anatomy} slug={game.slug} title={game.title} />
      <div className="game-card-info">
        <div className="game-meta"><span>{game.category}</span><span>{game.age}</span></div>
        <h3><Link href={"/games/" + game.slug}>{game.title}</Link></h3>
        <p>{game.subtitle}</p>
      </div>
    </article>
  );
}
