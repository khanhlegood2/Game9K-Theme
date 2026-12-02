import Link from "next/link";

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
  return (
    <figure className={"folio-exhibit" + (compact ? " folio-exhibit--compact" : "") + (className ? " " + className : "")}>
      <div className="folio-exhibit__topline">
        <span>{label}</span>
        <span className="folio-exhibit__index">FOLIO / {meta.subtitle.split(" · ")[0]}</span>
      </div>
      <div className="folio-exhibit__frame">
        <iframe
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
