import styles from "./case-study-flow.module.css";

export interface FlowStep {
  title: string;
  detail: string;
}

interface CaseStudyFlowProps {
  steps: FlowStep[];
  /** Accessible name for the diagram. */
  label: string;
  caption?: string;
}

/** A numbered left-to-right pipeline (top-to-bottom on small screens). */
export default function CaseStudyFlow({ steps, label, caption }: CaseStudyFlowProps) {
  return (
    <section className={styles.section}>
      <div className={styles.frame}>
        <figure className={styles.figure} aria-label={label}>
          <ol className={styles.steps} style={{ "--steps": steps.length } as React.CSSProperties}>
            {steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.number} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.title}>{step.title}</span>
                <span className={styles.detail}>{step.detail}</span>
              </li>
            ))}
          </ol>
          {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
