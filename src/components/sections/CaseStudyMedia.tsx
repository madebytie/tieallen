import Video from "@/components/ui/Video";
import { muxPlaybackId } from "@/data/mux-videos";
import fs from "node:fs";
import path from "node:path";
import styles from "./case-study-media.module.css";

/**
 * A screenshot or video for a case study, read from /public.
 *
 * Server-only: it checks the file exists at render time (build time in
 * production, every request in dev). A missing file renders a labeled
 * placeholder in dev, so the page shows what still needs capturing, and
 * nothing at all in production, so a case study can ship before every
 * screenshot is in.
 */

export interface MediaSpec {
  /** Path under /public, e.g. "/projects/subtle-energy/admin-orders.webp", or a Mux key from src/data/mux-videos.ts. .mp4/.webm/.mov render as video. */
  src: string;
  alt: string;
  /**
   * CSS aspect-ratio. Real media keeps its natural shape unless this is set;
   * the dev placeholder uses it, or 16/10 (phone: 9/19.5).
   */
  aspectRatio?: string;
  /** browser = window chrome for desktop app screens; phone = handset frame; plain = rounded card. */
  frame?: "browser" | "phone" | "plain";
  /** Optional poster image for videos. */
  poster?: string;
  /** Dev placeholder only: what to capture. */
  hint?: string;
  /** Caption under the frame. */
  caption?: string;
  /** object-position for images that are taller than the frame. */
  objectPosition?: string;
  /** Fill the parent's height, cropping with object-fit (used for bento tiles). */
  fill?: boolean;
}

/** True for a file in /public or a video hosted on Mux (src is its key). */
export function mediaExists(src: string): boolean {
  return Boolean(muxPlaybackId(src)) || fs.existsSync(path.join(process.cwd(), "public", src));
}

/** True when the media should take up space on the page. */
export function showMedia(spec?: MediaSpec | null): spec is MediaSpec {
  if (!spec) return false;
  return mediaExists(spec.src) || process.env.NODE_ENV !== "production";
}

const VIDEO = /\.(mp4|webm|mov)$/i;

export default function CaseStudyMedia({
  src,
  alt,
  aspectRatio,
  frame = "plain",
  poster,
  hint,
  caption,
  objectPosition,
  fill = false,
}: MediaSpec) {
  const exists = mediaExists(src);
  if (!exists && process.env.NODE_ENV === "production") return null;

  const ratio = aspectRatio ?? (frame === "phone" ? "9/19.5" : "16/10");
  const mediaStyle = { aspectRatio, objectPosition };
  const frameClass =
    frame === "browser" ? styles.browser : frame === "phone" ? styles.phone : styles.plain;

  const body = !exists ? (
    <div className={styles.placeholder} style={{ aspectRatio: ratio }}>
      <span className={styles.placeholderLabel}>Screenshot needed</span>
      <code className={styles.placeholderPath}>{src}</code>
      {hint && <span className={styles.placeholderHint}>{hint}</span>}
    </div>
  ) : VIDEO.test(src) ? (
    <Video
      className={styles.media}
      style={mediaStyle}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={styles.media}
      style={mediaStyle}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );

  return (
    <figure className={fill ? `${styles.figure} ${styles.fill}` : styles.figure}>
      <div className={frameClass}>
        {frame === "browser" && (
          <div className={styles.browserBar} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        )}
        <div className={styles.screen}>{body}</div>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
