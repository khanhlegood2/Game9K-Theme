"use client";

import { CreatorCredit } from "@/components/CreatorCredit";
import { useFrameLanguage } from "@/components/i18n/useFrameLanguage";
import { useCallback, useEffect } from "react";

export type FolioPlateName = "heart" | "grid" | "hashmap" | "attention";

const plateMeta: Record<FolioPlateName, { en: string; vi: string; number: string }> = {
  heart: { en: "The heart, as a double pump", vi: "Trái tim như một máy bơm kép", number: "II" },
  grid: { en: "The grid, as a miniature", vi: "Lưới điện thu nhỏ", number: "III" },
  hashmap: { en: "The hash map, as a sorting office", vi: "Bảng băm như một bưu cục phân loại", number: "IV" },
  attention: { en: "Attention, as an assay bench", vi: "Cơ chế chú ý như một bàn thí nghiệm", number: "I" }
};

export function FolioExhibit({
  plate,
  label,
  description,
  compact = false,
  className = ""
}: {
  plate: FolioPlateName;
  label: string;
  description: string;
  compact?: boolean;
  className?: string;
}) {
  const meta = plateMeta[plate];
  const { language, frameRef, syncLanguage } = useFrameLanguage();
  const requestFrameSize = useCallback(() => {
    frameRef.current?.contentWindow?.postMessage({ type: "game9k:folio:measure" }, "*");
  }, [frameRef]);

  useEffect(() => {
    const onFolioResize = (event: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      const data = event.data as { folio?: string; h?: number } | null;
      if (!data || data.folio !== plate || typeof data.h !== "number" || !Number.isFinite(data.h)) return;
      // The inspector can extend below the artwork, especially on narrow screens.
      // Size to the plate rather than clipping its translated content.
      const height = Math.max(260, Math.min(1200, Math.ceil(data.h)));
      frame.style.height = height + "px";
      // Let the wrapper include its borders outside the frame, rather than
      // cutting off the last pixels of the content with overflow: hidden.
      if (frame.parentElement) frame.parentElement.style.height = "auto";
    };

    window.addEventListener("message", onFolioResize);
    // The frame may have loaded before hydration installed this listener.
    requestFrameSize();
    return () => window.removeEventListener("message", onFolioResize);
  }, [frameRef, plate, requestFrameSize]);

  return (
    <figure className={"folio-exhibit" + (compact ? " folio-exhibit--compact" : "") + (className ? " " + className : "")}>
      <div className="folio-exhibit__topline">
        <span>{label}</span>
        <span className="folio-exhibit__index" data-i18n-ignore>FOLIO / {language === "vi" ? "Tấm" : "Plate"} {meta.number}</span>
      </div>
      <div className="folio-exhibit__frame">
        <iframe
          ref={frameRef}
          src={"/folio/" + plate + ".html"}
          title={language === "vi" ? `${meta.vi} — hình minh họa Folio Anatomy tương tác` : `${meta.en} — interactive Folio Anatomy illustration`}
          data-i18n-ignore
          loading="lazy"
          referrerPolicy="no-referrer"
          allow="fullscreen"
          onLoad={() => { syncLanguage(); requestFrameSize(); }}
        />
      </div>
      <figcaption className="folio-exhibit__caption">
        <span>{description}</span>
        <CreatorCredit />
      </figcaption>
    </figure>
  );
}
