import CaseStudyMedia, { showMedia, type MediaSpec } from "./CaseStudyMedia";
import styles from "./case-study-chapters.module.css";

interface CaseStudyGalleryProps {
  items: MediaSpec[];
  /** Columns on desktop. */
  columns?: 2 | 3 | 4;
  /** Columns at 900px and below. */
  columnsSmall?: 1 | 2;
  /** Grey rounded panel behind the items (good for phone screens). */
  panel?: boolean;
  bgColor?: string;
  /**
   * grid: equal columns. bento: the first item large on the left, the rest
   * stacked on the right and cropped to match its height (one column on mobile).
   * row: one row at a shared height, each item as wide as its shape needs, at
   * every screen size. Needs `aspectRatio` (e.g. "590/1368") on every item.
   */
  layout?: "grid" | "bento" | "row";
}

/** "590/1368" or "1.5" → width / height; 1 when missing. */
function ratio(aspectRatio?: string): number {
  if (!aspectRatio) return 1;
  const [w, h = "1"] = aspectRatio.split("/");
  const value = Number(w) / Number(h);
  return Number.isFinite(value) && value > 0 ? value : 1;
}

/** A row of screenshots or videos. Items without a file are skipped in production. */
export default function CaseStudyGallery({
  items,
  columns = 3,
  columnsSmall = 1,
  panel = false,
  bgColor,
  layout = "grid",
}: CaseStudyGalleryProps) {
  const visible = items.filter((item) => showMedia(item));
  if (visible.length === 0) return null;

  const bento = layout === "bento" && visible.length > 1;

  const grid = layout === "row" ? (
    <div className={styles.galleryRow}>
      {visible.map((item) => (
        <div key={item.src} style={{ flex: `${ratio(item.aspectRatio)} 1 0` }}>
          <CaseStudyMedia {...item} />
        </div>
      ))}
    </div>
  ) : bento ? (
    <div
      className={styles.galleryBento}
      style={{ "--bento-rows": visible.length - 1 } as React.CSSProperties}
    >
      {visible.map((item, i) => (
        <CaseStudyMedia key={item.src} {...item} fill={i > 0} />
      ))}
    </div>
  ) : (
    <div
      className={styles.galleryGrid}
      style={{ "--cols": Math.min(columns, visible.length), "--cols-sm": columnsSmall } as React.CSSProperties}
    >
      {visible.map((item) => (
        <CaseStudyMedia key={item.src} {...item} />
      ))}
    </div>
  );

  return (
    <section className={styles.section} style={bgColor ? { backgroundColor: bgColor } : undefined}>
      <div className={styles.frame}>{panel ? <div className={styles.galleryPanel}>{grid}</div> : grid}</div>
    </section>
  );
}
