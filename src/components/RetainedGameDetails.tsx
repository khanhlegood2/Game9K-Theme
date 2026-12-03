"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { games } from "@/lib/catalog";
import { shouldRetainGameDetail } from "@/lib/retainedDetails";

const GameDetail = dynamic(() => import("@/components/GameDetail").then((module) => module.GameDetail));
const retainedGames = games.filter(shouldRetainGameDetail);

type DetailView = { slug: string; content: ReactNode };
type DetailRetentionProps = { activeSlug: string | null; views: readonly DetailView[]; children: ReactNode };

/** Retain only visited heavy details, keeping their iframe documents in place. */
export function DetailRetention({ activeSlug, views, children }: DetailRetentionProps) {
  const [visited, setVisited] = useState<ReadonlySet<string>>(() => new Set(activeSlug ? [activeSlug] : []));
  useEffect(() => {
    if (!activeSlug) return;
    setVisited((current) => current.has(activeSlug) ? current : new Set([...current, activeSlug]));
  }, [activeSlug]);

  return (
    <>
      {children}
      {views.map(({ slug, content }) => (slug === activeSlug || visited.has(slug)) && (
        <div key={slug} data-retained-detail={slug} hidden={slug !== activeSlug}>{content}</div>
      ))}
    </>
  );
}

export function RetainedGameDetails({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const activeGame = retainedGames.find((game) => pathname === `/games/${game.slug}`);
  return (
    <DetailRetention
      activeSlug={activeGame?.slug ?? null}
      views={retainedGames.map((game) => ({ slug: game.slug, content: <GameDetail game={game} /> }))}
    >
      {children}
    </DetailRetention>
  );
}
