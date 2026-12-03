"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./startup-velocity.module.css";

export default function StartupVelocity() {
  const [inView, setInView] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2, // Trigger when 20% of the grid is visible
        rootMargin: "50px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stats = [
    {
      value: "2+ Weeks",
      title: "Time to Launch",
      desc: "A landing page or a brand can be done in a couple of weeks. Bigger products ship in stages, so you're using working software early instead of waiting months for a launch.",
    },
    {
      value: "1:1",
      title: "No Handoffs",
      desc: "You work with the person doing the work. I design the brand and the interface, then build the front end, the back end, and the infrastructure, so nothing gets lost between a designer, a developer, and a project manager.",
    },
    {
      value: "Async",
      title: "Written Updates",
      desc: "Progress comes as written updates and preview links you can review on your own time. We get on a call when a decision needs one.",
    },
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>• How I work</span>
          <h2 className={styles.title}>One person, start to finish.</h2>
        </div>

        <div className={styles.grid} ref={gridRef}>
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`${styles.statBlock} ${inView ? styles.statBlockInView : ""}`}
            >
              <div className={styles.statValue}>{stat.value}</div>
              <h3 className={styles.statTitle}>{stat.title}</h3>
              <p className={styles.statDesc}>{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
