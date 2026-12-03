import styles from "./case-study-chapters.module.css";

interface CaseStudyChapterProps {
  /** "01", "02", … */
  number: string;
  eyebrow: string;
  heading: string;
  intro?: string;
  id?: string;
}

/** Opens a numbered chapter of a long case study. */
export default function CaseStudyChapter({ number, eyebrow, heading, intro, id }: CaseStudyChapterProps) {
  return (
    <section className={styles.chapter} id={id}>
      <div className={styles.chapterInner}>
        <div>
          <p className={styles.chapterLabel}>
            <span className={styles.chapterNumber}>{number}</span>
            <span className={styles.chapterEyebrow}>{eyebrow}</span>
          </p>
          <h2 className={styles.chapterHeading}>{heading}</h2>
        </div>
        {intro && <p className={styles.chapterIntro}>{intro}</p>}
      </div>
    </section>
  );
}
