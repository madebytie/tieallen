import { mediaExists } from "./CaseStudyMedia";
import styles from "./phone-mockup.module.css";

/**
 * A phone screenshot inside a simple SVG handset (rounded body, side buttons,
 * Dynamic Island), with a status bar above the app and a home-indicator strip
 * below it so the screen's rounded corners never clip the app. The app area
 * is shaped to the Subtle Energy screenshot (1210 × 2070); a taller image is
 * cropped from the top. Pass it as
 * CaseStudyFeature's `aside`. Like CaseStudyMedia, a missing file shows an
 * empty screen with a label in dev and renders nothing in production.
 */
export default function PhoneMockup({ src, alt, hint }: { src: string; alt: string; hint?: string }) {
  const exists = mediaExists(src);
  if (!exists && process.env.NODE_ENV === "production") return null;

  return (
    <figure className={styles.figure}>
      <div className={styles.device}>
        <div className={styles.screen}>
          <div className={styles.status} aria-hidden="true">
            <span>9:41</span>
            <svg viewBox="0 0 27 12">
              <rect x="0.5" y="0.5" width="23" height="11" rx="3.5" fill="none" stroke="currentColor" opacity="0.4" />
              <rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor" />
              <path d="M25 4v4a2 2 0 0 0 0-4Z" fill="currentColor" opacity="0.4" />
            </svg>
          </div>
          <div className={styles.app}>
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
          <div className={styles.home} aria-hidden="true">
            <span />
          </div>
        </div>
        <svg className={styles.frame} viewBox="0 0 312 573" aria-hidden="true">
          {/* side buttons */}
          <rect x="0" y="118" width="4" height="30" rx="2" fill="#2a2a30" />
          <rect x="0" y="168" width="4" height="56" rx="2" fill="#2a2a30" />
          <rect x="0" y="236" width="4" height="56" rx="2" fill="#2a2a30" />
          <rect x="308" y="188" width="4" height="88" rx="2" fill="#2a2a30" />
          {/* body with the screen cut out */}
          <path
            fillRule="evenodd"
            fill="#121216"
            d="M54 4h204a50 50 0 0 1 50 50v465a50 50 0 0 1-50 50H54a50 50 0 0 1-50-50V54A50 50 0 0 1 54 4Z M56 16h200a40 40 0 0 1 40 40v461a40 40 0 0 1-40 40H56a40 40 0 0 1-40-40V56a40 40 0 0 1 40-40Z"
          />
          {/* Dynamic Island */}
          <rect x="118" y="28" width="76" height="22" rx="11" fill="#121216" />
        </svg>
      </div>
    </figure>
  );
}
