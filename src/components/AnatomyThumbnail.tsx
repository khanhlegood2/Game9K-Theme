import Link from "next/link";
import { CreatorCredit } from "@/components/CreatorCredit";
import type { AnatomyFigure } from "@/lib/catalog";

const figureNames: Record<AnatomyFigure, string> = {
  "arcade-cabinet": "Arcade cabinet",
  "ripple-tank": "Ripple tank",
  "dial-indicator": "Dial indicator",
  "raptor-engine": "Raptor 2 engine",
  "desk-computer": "Desk computer",
  "push-button": "Push button"
};

export function AnatomyThumbnail({
  figure,
  slug,
  title,
  detail = false
}: {
  figure: AnatomyFigure;
  slug: string;
  title: string;
  detail?: boolean;
}) {
  const figureName = figureNames[figure];
  return (
    <div className={"anatomy-thumb-wrap" + (detail ? " anatomy-thumb-wrap--detail" : "")}>
      <div className={"game-art anatomy-game-art" + (detail ? " anatomy-game-art--detail" : "")}>
        <iframe
          className="anatomy-game-art__frame"
          src={"/anatomy/" + figure + ".html"}
          title={title + " — animated " + figureName + " illustration"}
          loading="lazy"
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          allow="fullscreen"
        />
        <span className="anatomy-game-art__label" aria-hidden="true">ANATOMY / INTERACTIVE FIGURE</span>
        {!detail ? (
          <Link className="anatomy-game-art__open" href={"/games/" + slug} aria-label={"Mở concept " + title}>↗</Link>
        ) : null}
        <span className="anatomy-game-art__credit" aria-hidden="true">FIGURE · {figureName.toUpperCase()}</span>
      </div>
      <CreatorCredit />
    </div>
  );
}
