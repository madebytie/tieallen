import styles from "./case-study-architecture.module.css";

export interface ArchNode {
  title: string;
  detail: string;
  tag?: string;
}

export interface ArchLane {
  title: string;
  subtitle?: string;
  nodes: ArchNode[];
  /** Visually emphasise this lane (the system being described). */
  primary?: boolean;
}

export interface ArchLink {
  label: string;
  /** right = left lane → right lane; left = back; both = two-way. Becomes down/up when stacked. */
  dir: "right" | "left" | "both";
}

interface CaseStudyArchitectureProps {
  /** Accessible name for the diagram. */
  label: string;
  /** Exactly three lanes, left to right. */
  lanes: [ArchLane, ArchLane, ArchLane];
  /** Arrows between lanes[0]↔lanes[1] and lanes[1]↔lanes[2]. */
  links: [ArchLink[], ArchLink[]];
  /** Optional row underneath, connected up to the middle lane. */
  footer?: { title: string; subtitle?: string; chips: string[]; link: ArchLink };
  caption?: string;
}

function Arrow({ link }: { link: ArchLink }) {
  return (
    <li className={styles.link}>
      <span className={styles.linkLabel}>{link.label}</span>
      <span className={`${styles.arrow} ${styles[`arrow_${link.dir}`]}`} aria-hidden="true" />
    </li>
  );
}

function Lane({ lane }: { lane: ArchLane }) {
  return (
    <div className={`${styles.lane} ${lane.primary ? styles.lanePrimary : ""}`}>
      <div className={styles.laneHead}>
        <span className={styles.laneTitle}>{lane.title}</span>
        {lane.subtitle && <span className={styles.laneSub}>{lane.subtitle}</span>}
      </div>
      <ul className={styles.nodes}>
        {lane.nodes.map((n) => (
          <li key={n.title} className={styles.node}>
            <span className={styles.nodeTop}>
              <span className={styles.nodeTitle}>{n.title}</span>
              {n.tag && <span className={styles.tag}>{n.tag}</span>}
            </span>
            <span className={styles.nodeDetail}>{n.detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * A three-lane system diagram (outside world → the app → services) with
 * labeled arrows between lanes and an optional connected row underneath.
 * HTML/CSS only; lanes stack with vertical arrows on narrow screens.
 */
export default function CaseStudyArchitecture({ label, lanes, links, footer, caption }: CaseStudyArchitectureProps) {
  return (
    <section className={styles.section}>
      <div className={styles.frame}>
        <figure className={styles.card} aria-label={label}>
          <div className={styles.grid}>
            <Lane lane={lanes[0]} />
            <ul className={styles.links}>
              {links[0].map((l) => (
                <Arrow key={l.label} link={l} />
              ))}
            </ul>
            <Lane lane={lanes[1]} />
            <ul className={styles.links}>
              {links[1].map((l) => (
                <Arrow key={l.label} link={l} />
              ))}
            </ul>
            <Lane lane={lanes[2]} />

            {footer && (
              <>
                <ul className={`${styles.links} ${styles.linksVertical}`}>
                  <Arrow link={footer.link} />
                </ul>
                <div className={styles.footer}>
                  <div className={styles.laneHead}>
                    <span className={styles.laneTitle}>{footer.title}</span>
                    {footer.subtitle && <span className={styles.laneSub}>{footer.subtitle}</span>}
                  </div>
                  <ul className={styles.chips}>
                    {footer.chips.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
          {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
