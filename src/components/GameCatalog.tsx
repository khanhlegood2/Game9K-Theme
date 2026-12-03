"use client";

import { useState } from "react";
import { GameCard } from "@/components/GameCard";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { categories, games } from "@/lib/catalog";

export function GameCatalog() {
  const { language } = useLanguage();
  const [active, setActive] = useState<(typeof categories)[number]>("Tất cả");
  const visibleCount = active === "Tất cả" ? games.length : games.filter((game) => game.category === active).length;

  return (
    <>
      <div className="catalog-toolbar">
        <div className="category-tabs" role="group" aria-label="Lọc theo chủ đề">
          {categories.map((category) => (
            <button key={category} type="button" className={active === category ? "filter-chip is-active" : "filter-chip"} aria-pressed={active === category} onClick={() => setActive(category)}>{category}</button>
          ))}
        </div>
        <span className="catalog-count" data-i18n-ignore aria-live="polite">
          {visibleCount} {language === "vi" ? "ý tưởng game" : visibleCount === 1 ? "game concept" : "game concepts"}
        </span>
      </div>
      <div className="game-grid">
        {/* Keep interactive frames mounted when filtering: tearing down their
            SVG/WebGL work can stall the menu and also discards their state. */}
        {games.map((game) => <GameCard game={game} key={game.slug} hidden={active !== "Tất cả" && game.category !== active}/>)}
      </div>
    </>
  );
}
