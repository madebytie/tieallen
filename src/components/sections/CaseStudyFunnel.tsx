import styles from "./case-study-funnel.module.css";

interface Step {
  title: string;
  detail: string;
}

interface Email {
  day: string;
  label: string;
  highlight?: boolean;
}

interface CaseStudyFunnelProps {
  /** Accessible name for the diagram. */
  label: string;
  /** Steps before the split, left to right. */
  entry: Step[];
  /** Label over the per-result emails. */
  branchLabel: string;
  branches: { level: string; name: string }[];
  /** The tailored emails every branch gets (same days, different copy). */
  branchEmails: Email[];
  /** Label over the shared emails. */
  coreLabel: string;
  core: Email[];
  outcomes: (Step & { tone?: "exit" })[];
  caption?: string;
}

/**
 * Quiz → opt-in → one tailored track per result → a shared sequence → exit.
 * Pure HTML/CSS so it stays sharp and readable at every width.
 */
export default function CaseStudyFunnel({
  label,
  entry,
  branchLabel,
  branches,
  branchEmails,
  coreLabel,
  core,
  outcomes,
  caption,
}: CaseStudyFunnelProps) {
  return (
    <section className={styles.section}>
      <div className={styles.frame}>
        <figure className={styles.card} aria-label={label}>
          {/* 1. Entry */}
          <ol className={styles.entry}>
            {entry.map((step, i) => (
              <li key={step.title} className={styles.entryStep}>
                <span className={styles.entryIndex} aria-hidden="true">
                  {i + 1}
                </span>
                <span className={styles.entryTitle}>{step.title}</span>
                <span className={styles.entryDetail}>{step.detail}</span>
              </li>
            ))}
          </ol>

          <div className={styles.stem} aria-hidden="true" />

          {/* 2. Split by result */}
          <p className={styles.groupLabel}>{branchLabel}</p>
          <div className={styles.stemShort} aria-hidden="true" />
          <ul className={styles.branches}>
            {branches.map((b) => (
              <li key={b.name} className={styles.branch}>
                <span className={styles.branchLevel}>{b.level}</span>
                <span className={styles.branchName}>{b.name}</span>
                <ol className={styles.branchEmails}>
                  {branchEmails.map((e) => (
                    <li key={e.day}>
                      <span className={styles.day}>{e.day}</span>
                      <span>{e.label}</span>
                    </li>
                  ))}
                </ol>
              </li>
            ))}
          </ul>

          <div className={styles.stem} aria-hidden="true" />

          {/* 3. Shared sequence */}
          <p className={styles.groupLabel}>{coreLabel}</p>
          <ol className={styles.core} style={{ "--count": core.length } as React.CSSProperties}>
            {core.map((e) => (
              <li key={e.day} className={`${styles.coreItem} ${e.highlight ? styles.coreHighlight : ""}`}>
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.day}>{e.day}</span>
                <span className={styles.coreText}>{e.label}</span>
              </li>
            ))}
          </ol>

          {/* 4. Where people end up */}
          <ul className={styles.outcomes}>
            {outcomes.map((o) => (
              <li key={o.title} className={`${styles.outcome} ${o.tone === "exit" ? styles.outcomeExit : ""}`}>
                <span className={styles.outcomeTitle}>{o.title}</span>
                <span className={styles.outcomeDetail}>{o.detail}</span>
              </li>
            ))}
          </ul>

          {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
