"use client";

import Link from "next/link";
import { CreatorCredit } from "@/components/CreatorCredit";
import { useFrameLanguage } from "@/components/i18n/useFrameLanguage";
import type { AnatomyFigure } from "@/lib/catalog";

const figureNames: Record<AnatomyFigure, { en: string; vi: string }> = {
  "arcade-cabinet": { en: "Arcade cabinet", vi: "Tủ trò chơi arcade" },
  "ripple-tank": { en: "Ripple tank", vi: "Bể sóng" },
  "dial-indicator": { en: "Dial indicator", vi: "Đồng hồ đo" },
  "raptor-engine": { en: "Raptor 2 engine", vi: "Động cơ Raptor 2" },
  "desk-computer": { en: "Desk computer", vi: "Máy tính để bàn" },
  "push-button": { en: "Push button", vi: "Nút nhấn" }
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
  const { language, frameRef, syncLanguage } = useFrameLanguage();
  const figureName = figureNames[figure][language];
  return (
    <div className={"anatomy-thumb-wrap" + (detail ? " anatomy-thumb-wrap--detail" : "")}>
      <div className={"game-art anatomy-game-art" + (detail ? " anatomy-game-art--detail" : "")}>
        <iframe
          ref={frameRef}
          className="anatomy-game-art__frame"
          src={"/anatomy/" + figure + ".html"}
          title={language === "vi" ? `${title} — hình minh họa ${figureName.toLocaleLowerCase("vi")} chuyển động` : `${title} — animated ${figureName} illustration`}
          data-i18n-ignore
          loading="lazy"
          sandbox="allow-scripts"
          referrerPolicy="no-referrer"
          allow="fullscreen"
          onLoad={syncLanguage}
        />
        <span className="anatomy-game-art__label" aria-hidden="true">ANATOMY / HÌNH MINH HỌA TƯƠNG TÁC</span>
        {!detail ? (
          <Link className="anatomy-game-art__open" href={"/games/" + slug} aria-label={language === "vi" ? `Mở concept ${title}` : `Open the ${title} concept`} data-i18n-ignore>↗</Link>
        ) : null}
        <span className="anatomy-game-art__credit" aria-hidden="true" data-i18n-ignore>
          {language === "vi" ? "MÔ HÌNH" : "FIGURE"} · {figureName.toUpperCase()}
        </span>
      </div>
      <CreatorCredit />
    </div>
  );
}
