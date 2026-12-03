import styles from "./case-study-code.module.css";

interface CaseStudyCodeProps {
  /** Shown in the window bar, e.g. "render-plan.json". */
  filename: string;
  code: string;
  caption?: string;
}

// Minimal JSON highlighter: keys, strings, and literals. Server-rendered, no JS.
const TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)|(…)/g;

function highlight(code: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of code.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(code.slice(last, at));
    if (m[1] && m[2]) {
      out.push(
        <span key={i++} className={styles.key}>
          {m[1]}
        </span>,
        m[2],
      );
    } else if (m[1]) {
      out.push(
        <span key={i++} className={styles.str}>
          {m[1]}
        </span>,
      );
    } else if (m[3] || m[4]) {
      out.push(
        <span key={i++} className={styles.lit}>
          {m[0]}
        </span>,
      );
    } else {
      out.push(
        <span key={i++} className={styles.muted}>
          {m[0]}
        </span>,
      );
    }
    last = at + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/** A code sample in an editor-style window. */
export default function CaseStudyCode({ filename, code, caption }: CaseStudyCodeProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.window}>
        <div className={styles.bar}>
          <span className={styles.dots} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className={styles.filename}>{filename}</span>
        </div>
        <pre className={styles.pre}>
          <code>{highlight(code)}</code>
        </pre>
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
