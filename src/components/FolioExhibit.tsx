"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export type FolioPlateName = "heart" | "grid" | "hashmap" | "attention";

const plateMeta: Record<FolioPlateName, { title: string; subtitle: string }> = {
  heart: { title: "The heart, as a double pump", subtitle: "Plate II · Physiology" },
  grid: { title: "The grid, as a miniature", subtitle: "Plate III · Energy systems" },
  hashmap: { title: "The hash map, as a sorting office", subtitle: "Plate IV · Data structures" },
  attention: { title: "Attention, as an assay bench", subtitle: "Plate I · Machine learning" }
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
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const onFolioResize = (event: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      const data = event.data as { folio?: string; h?: number } | null;
      if (!data || data.folio !== plate || typeof data.h !== "number" || !Number.isFinite(data.h)) return;
      const height = Math.max(260, Math.min(compact ? 520 : 480, Math.round(data.h)));
      frame.style.height = height + "px";
      if (frame.parentElement) frame.parentElement.style.height = height + "px";
    };

    window.addEventListener("message", onFolioResize);
    return () => window.removeEventListener("message", onFolioResize);
  }, [plate, compact]);

  return (
    <figure className={"folio-exhibit" + (compact ? " folio-exhibit--compact" : "") + (className ? " " + className : "")}>
      <div className="folio-exhibit__topline">
        <span>{label}</span>
        <span className="folio-exhibit__index">FOLIO / {meta.subtitle.split(" · ")[0]}</span>
      </div>
      <div className="folio-exhibit__frame">
        <iframe
          ref={frameRef}
          src={"/folio/" + plate + ".html"}
          title={meta.title + " — interactive Folio Anatomy illustration"}
          loading="lazy"
          referrerPolicy="no-referrer"
          allow="fullscreen"
        />
      </div>
      <figcaption className="folio-exhibit__caption">
        <span>{description}</span>
        <span className="folio-exhibit__credit"><Link href="https://github.com/khanhlegood2/folio-anatomy" target="_blank" rel="noreferrer">Folio Anatomy · MIT ↗</Link></span>
      </figcaption>
    </figure>
  );
}
