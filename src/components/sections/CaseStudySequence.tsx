import styles from "./case-study-sequence.module.css";

export type SequenceRow =
  | { phase: string }
  | {
      /** Participant indexes. from === to renders a note on that lifeline. */
      from: number;
      to: number;
      label: string;
      detail?: string;
      /** Dashed line for a response. */
      reply?: boolean;
    };

interface CaseStudySequenceProps {
  /** Accessible name for the diagram. */
  label: string;
  participants: { name: string; sub?: string }[];
  rows: SequenceRow[];
  caption?: string;
}

/**
 * A sequence diagram: participants across the top, lifelines down, numbered
 * messages between them. Collapses to a numbered list with "from → to"
 * labels on small screens.
 */
export default function CaseStudySequence({ label, participants, rows, caption }: CaseStudySequenceProps) {
  const cols = participants.length;
  // Message numbers, skipping phase dividers (computed up front: no mutation during render).
  const numbers = rows.map((_, i) => rows.slice(0, i + 1).filter((r) => !("phase" in r)).length);

  return (
    <section className={styles.section}>
      <div className={styles.frame}>
        <figure className={styles.card} aria-label={label}>
          <div className={styles.diagram} style={{ "--cols": cols } as React.CSSProperties}>
            {/* lifelines */}
            <div className={styles.lifelines} aria-hidden="true">
              {participants.map((p) => (
                <span key={p.name} />
              ))}
            </div>

            <ol className={styles.heads}>
              {participants.map((p) => (
                <li key={p.name} className={styles.head}>
                  <span className={styles.headName}>{p.name}</span>
                  {p.sub && <span className={styles.headSub}>{p.sub}</span>}
                </li>
              ))}
            </ol>

            <ol className={styles.rows}>
              {rows.map((row, i) => {
                if ("phase" in row) {
                  return (
                    <li key={`phase-${i}`} className={styles.phase}>
                      <span>{row.phase}</span>
                    </li>
                  );
                }

                const n = numbers[i];
                const self = row.from === row.to;
                const start = Math.min(row.from, row.to);
                const span = Math.abs(row.to - row.from) + 1;
                const leftToRight = row.to > row.from;
                const route = self
                  ? participants[row.from].name
                  : `${participants[row.from].name} → ${participants[row.to].name}`;

                return (
                  <li
                    key={`${n}-${row.label}`}
                    className={`${styles.row} ${self ? styles.self : ""}`}
                    style={
                      {
                        gridColumn: `${start + 1} / span ${span}`,
                        "--span": span,
                      } as React.CSSProperties
                    }
                  >
                    <span className={styles.route}>{route}</span>
                    <span className={styles.message}>
                      <span className={styles.num}>{n}</span>
                      <span className={styles.text}>
                        <span className={styles.label}>{row.label}</span>
                        {row.detail && <span className={styles.detail}>{row.detail}</span>}
                      </span>
                    </span>
                    {!self && (
                      <span
                        className={`${styles.line} ${row.reply ? styles.reply : ""} ${
                          leftToRight ? styles.toRight : styles.toLeft
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
          {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
