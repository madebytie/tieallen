import styles from "./case-study-stats-card.module.css";

export interface CaseStudyStat {
  value: string;
  label: string;
  detail?: string;
}

interface CaseStudyStatsCardProps {
  stats: CaseStudyStat[];
  /** Short line in the card's top-left, e.g. "Migration by the numbers". */
  title?: string;
  /** Paragraphs under the numbers. */
  notes?: string[];
}

/** One large card holding a grid of stats. Server component, no animation. */
export default function CaseStudyStatsCard({ stats, title, notes }: CaseStudyStatsCardProps) {
  return (
    <section className={styles.section}>
      <div className={styles.frame}>
        <div className={styles.card}>
          {title && <p className={styles.title}>{title}</p>}
          <dl className={styles.grid}>
            {stats.map((s) => (
              <div key={s.label} className={styles.stat}>
                <dt className={styles.label}>{s.label}</dt>
                <dd className={styles.value}>{s.value}</dd>
                {s.detail && <dd className={styles.detail}>{s.detail}</dd>}
              </div>
            ))}
          </dl>
          {notes && notes.length > 0 && (
            <div className={styles.notes}>
              {notes.map((n) => (
                <p key={n}>{n}</p>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
