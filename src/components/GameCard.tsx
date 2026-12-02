import Link from "next/link";
import type { GameConcept } from "@/lib/catalog";

export function GameCard({ game, compact = false }: { game: GameConcept; compact?: boolean }) {
  return (
    <article className={compact ? "game-card game-card-compact" : "game-card"}>
      <Link href={"/games/" + game.slug} className={"game-art art-" + game.art} aria-label={"Xem concept " + game.title}>
        <span className="art-orbit art-orbit-one" />
        <span className="art-orbit art-orbit-two" />
        <span className="art-sigil" aria-hidden="true">{game.category === "Kinh Thánh" ? "✳" : game.category === "Khoa học" ? "⌁" : game.category === "Tư duy" ? "◇" : game.category === "Sáng tạo" ? "✳" : "∞"}</span>
        <span className="art-title">{game.title}</span>
        <span className="art-caption">GAME CONCEPT · 9K</span>
        <span className="art-open">↗</span>
      </Link>
      <div className="game-card-info">
        <div className="game-meta"><span>{game.category}</span><span>{game.age}</span></div>
        <h3><Link href={"/games/" + game.slug}>{game.title}</Link></h3>
        <p>{game.subtitle}</p>
      </div>
    </article>
  );
}