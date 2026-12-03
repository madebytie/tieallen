import { mediaExists } from "./CaseStudyMedia";
import styles from "./phone-mockup.module.css";

/**
 * A phone screenshot inside a simple SVG handset (rounded body, side buttons,
 * Dynamic Island). Pass it as CaseStudyFeature's `aside`. Like CaseStudyMedia,
 * a missing file shows an empty screen with a label in dev and renders
 * nothing in production.
 */
export default function PhoneMockup({ src, alt, hint }: { src: string; alt: string; hint?: string }) {
  const exists = mediaExists(src);
  if (!exists && process.env.NODE_ENV === "production") return null;

  return (
    <figure className={styles.figure}>
      <div className={styles.device}>
        <div className={styles.screen}>
          {exists ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={alt} loading="lazy" decoding="async" />
          ) : (
            <div className={styles.empty}>
              <span>Screenshot needed</span>
              <code>{src}</code>
              {hint && <small>{hint}</small>}
            </div>
          )}
        </div>
        <svg className={styles.frame} viewBox="0 0 312 632" aria-hidden="true">
          {/* side buttons */}
          <rect x="0" y="118" width="4" height="30" rx="2" fill="#2a2a30" />
          <rect x="0" y="168" width="4" height="56" rx="2" fill="#2a2a30" />
          <rect x="0" y="236" width="4" height="56" rx="2" fill="#2a2a30" />
          <rect x="308" y="188" width="4" height="88" rx="2" fill="#2a2a30" />
          {/* body with the screen cut out */}
          <path
            fillRule="evenodd"
            fill="#121216"
            d="M54 4h204a50 50 0 0 1 50 50v524a50 50 0 0 1-50 50H54a50 50 0 0 1-50-50V54A50 50 0 0 1 54 4Z M56 16h200a40 40 0 0 1 40 40v520a40 40 0 0 1-40 40H56a40 40 0 0 1-40-40V56a40 40 0 0 1 40-40Z"
          />
          {/* Dynamic Island */}
          <rect x="118" y="28" width="76" height="22" rx="11" fill="#121216" />
        </svg>
      </div>
    </figure>
  );
}
