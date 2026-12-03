import CaseStudyMedia, { showMedia, type MediaSpec } from "./CaseStudyMedia";
import styles from "./case-study-chapters.module.css";

interface CaseStudyFeatureProps {
  eyebrow?: string;
  heading: string;
  body: string;
  body2?: string;
  points?: string[];
  media?: MediaSpec;
  /** Any other visual for the media column (a code sample, a diagram). Takes precedence over media. */
  aside?: React.ReactNode;
  mediaPosition?: "left" | "right";
  /** Heading and body side by side, media full width underneath. For wide screens. */
  stacked?: boolean;
  bgColor?: string;
}

/**
 * Text beside (or above) a screenshot or video. When the media file isn't in
 * /public yet, production renders the text on its own.
 */
export default function CaseStudyFeature({
  eyebrow,
  heading,
  body,
  body2,
  points,
  media,
  aside,
  mediaPosition = "right",
  stacked = false,
  bgColor,
}: CaseStudyFeatureProps) {
  const hasMedia = Boolean(aside) || showMedia(media);
  const sectionStyle = bgColor ? { backgroundColor: bgColor } : undefined;

  const copy = (
    <>
      <p className={styles.body}>{body}</p>
      {body2 && <p className={styles.body}>{body2}</p>}
      {points && points.length > 0 && (
        <ul className={styles.points}>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </>
  );

  if (stacked) {
    return (
      <section className={styles.section} style={sectionStyle}>
        <div className={styles.frame}>
          <div className={styles.stackedText} style={hasMedia ? undefined : { marginBottom: 0 }}>
            <div className={styles.featureText}>
              {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
              <h3 className={styles.heading}>{heading}</h3>
            </div>
            <div className={styles.featureTextRight}>{copy}</div>
          </div>
          {aside ?? (hasMedia && media ? <CaseStudyMedia {...media} /> : null)}
        </div>
      </section>
    );
  }

  const gridClass = [
    styles.featureGrid,
    hasMedia && mediaPosition === "left" ? styles.mediaFirst : "",
    hasMedia ? "" : styles.textOnly,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={styles.section} style={sectionStyle}>
      <div className={styles.frame}>
        <div className={gridClass}>
          <div className={styles.featureText}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            <h3 className={styles.heading}>{heading}</h3>
            {copy}
          </div>
          {hasMedia && (
            <div className={styles.featureMedia}>
              {aside ?? (media ? <CaseStudyMedia {...media} /> : null)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
