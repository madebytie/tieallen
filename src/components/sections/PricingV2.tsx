"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import styles from "./pricing-v2.module.css";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

const tabs = [
  {
    id: "saas",
    label: "Web Apps",
    title: "Web App",
    timeline: "Custom",
    price: "$15,000+",
    description: "Web apps and SaaS products, designed and built front end to back end: the interface, the database, payments, AI features, and the cloud setup to run it.",
    features: [
      "Product strategy, UX, and interface design",
      "Front end: Next.js, React, TypeScript",
      "Back end: Postgres, auth, APIs, and payments",
      "AI features: assistants, data extraction, agents",
      "Cloud deployment and ongoing iteration",
    ],
  },
  {
    id: "website",
    label: "Website",
    title: "Web Design & Dev",
    timeline: "3–4 Weeks",
    price: "$10,000+",
    description: "Marketing websites, from strategy and design to a custom-built front end. One person does all of it, so the design you approve is the site that ships.",
    features: [
      "Strategy, wireframes, and UX mapping",
      "High-fidelity visual design and art direction",
      "Custom-built responsive front end",
      "Subtle motion and micro-interactions",
      "SEO foundation and analytics setup",
    ],
  },
  {
    id: "branding",
    label: "Branding",
    title: "Brand Identity",
    timeline: "2–3 Weeks",
    price: "$7,500+",
    description: "A complete visual identity system. Logo, type, color, and the rules that make the brand hold up everywhere you put it.",
    features: [
      "Brand strategy and discovery",
      "Logo, marks, and variations",
      "Color system and typography",
      "Brand guidelines and applications",
      "Social, business card, and collateral templates",
    ],
  },
  {
    id: "funnel",
    label: "Funnel",
    title: "Marketing Funnel",
    timeline: "2–3 Weeks",
    price: "$7,500+",
    description: "The landing page, the email and SMS follow-up, the CRM, and the tracking, connected so every new lead gets followed up automatically.",
    features: [
      "Landing page built for one conversion",
      "Email/SMS sequences and follow-up automation",
      "CRM setup in Vizon OS or GoHighLevel",
      "GoHighLevel to Vizon OS migration",
      "Vizon OS customized for your organization",
      "Conversion tracking and reporting",
      "Copy and conversion strategy",
    ],
  },
];

const capabilities = [
  "Product Strategy",
  "Product Design",
  "Design Systems",
  "Front-End Dev",
  "Back-End Dev",
  "AI Features",
  "Cloud Infrastructure",
  "Web Apps",
  "Websites",
  "Brand",
];

type RetainerTier = {
  badge: string;
  subtitle: string;
  description: string;
  price: string;
  suffix: string;
  isCustom: boolean;
};

function getRetainerTier(tasks: number): RetainerTier {
  if (tasks === 1) return {
    badge: "Standard",
    subtitle: "One active task at a time",
    description: "Ongoing product work, one task at a time: features designed, built front end to back end, and shipped. Brand and web work too, when you need it.",
    price: "$6,299",
    suffix: "/ month",
    isCustom: false,
  };
  if (tasks === 2) return {
    badge: "Accelerated",
    subtitle: "Two active tasks in parallel",
    description: "Two tasks moving at once, like a new feature and a redesign, or a back-end migration and the marketing site.",
    price: "$9,299",
    suffix: "/ month",
    isCustom: false,
  };
  return {
    badge: "Custom",
    subtitle: "3+ active tasks, full capacity",
    description: "Closer to having a technical product lead on your team, covering design, front end, back end, and AI. We set the scope and price together.",
    price: "Let's talk",
    suffix: "",
    isCustom: true,
  };
}

const RETAINER_TAB = { id: "retainer", label: "Retainer" };
const tabList = [RETAINER_TAB, ...tabs.map(({ id, label }) => ({ id, label }))];

export default function PricingV2() {
  const [activeTab, setActiveTab] = useState(RETAINER_TAB.id);
  const [tasks, setTasks] = useState(1);

  const activeContent = tabs.find(t => t.id === activeTab) ?? tabs[0];
  const retainer = getRetainerTier(tasks);
  const displayTasks = tasks >= 3 ? "3+" : String(tasks);

  return (
    <section className={styles.pricingFrame} id="pricing">
      <div className={styles.pricing}>
        <div className={styles.topNotch} aria-hidden="true" />

        <div className={styles.pricingHeader}>
          <h2 className={styles.pricingTitle}>
            <span className={styles.pricingTitleBold}>Pricing, up front.</span>
            <span className={styles.pricingTitleAccent}>No surprises.</span>
          </h2>
          <p className={styles.pricingSubtitle}>
            One-time scoped projects or a monthly retainer. Pick what fits, or start with a project and stay on.
          </p>
        </div>

        {/* Tabs */}
        <div className={styles.tabsContainer}>
          <div className={styles.tabsList}>
            {tabList.map(tab => (
              <button
                key={tab.id}
                type="button"
                aria-pressed={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.layoutSplit}>

          {activeTab !== RETAINER_TAB.id && (
          /* ONE-TIME PROJECT CARD */
          <div className={styles.horizontalCard}>
            <div className={styles.cardLeftNotch} aria-hidden="true" />
            <div className={styles.leftPane}>
              <div className={styles.cardHeaderArea}>
                <h3 className={styles.cardTitle}>{activeContent.title}</h3>
                <div className={styles.timelineWrap}>
                  <ClockIcon /> {activeContent.timeline}
                </div>
              </div>

              <p className={styles.description}>{activeContent.description}</p>

              <ul className={styles.featureList}>
                {activeContent.features.map(feature => (
                  <li key={feature} className={styles.feature}>
                    <span className={styles.featureIcon}><CheckIcon /></span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.rightPane}>
              <div className={`${styles.priceCard} ${styles.priceCardProject}`}>
                <div className={styles.priceCardTab} aria-hidden="true" />
                <div className={styles.priceCardAccent} aria-hidden="true" />
                <span className={styles.priceCardLogo} aria-hidden="true">tie<span className={styles.priceCardLogoDot}>.</span></span>
                <div className={styles.priceCardBottom}>
                  <span className={styles.priceLabel}>{activeContent.title}</span>
                  <span className={styles.price}>{activeContent.price}</span>
                </div>
              </div>
              <div className={styles.ctaBlock}>
                <Button label="Submit Project" href="/start" variant="dark" size="md" className={styles.ctaBtn} />
                <Button label="Book Call" href="/book" variant="light" size="md" className={styles.ctaBtn} />
              </div>
            </div>
          </div>
          )}

          {activeTab === RETAINER_TAB.id && (
          /* RETAINER CARD */
          <div className={styles.horizontalCard}>
            <div className={styles.cardLeftNotch} aria-hidden="true" />
            <div className={styles.leftPane}>
              <div className={styles.retainerHeaderStack}>
                <div className={styles.retainerTitleRow}>
                  <h3 className={styles.cardTitle}>Monthly Retainer</h3>
                </div>

                <p className={styles.description}>{retainer.description}</p>
              </div>

              <ul className={styles.featureList}>
                <li className={styles.feature}>
                  <div className={styles.taskSelector}>
                    <div className={styles.taskCounter}>
                      <button
                        onClick={() => setTasks(prev => Math.max(1, prev - 1))}
                        disabled={tasks <= 1}
                        className={styles.counterBtn}
                        aria-label="Decrease active tasks"
                      >
                        −
                      </button>
                      <span className={styles.counterValue}>{displayTasks}</span>
                      <button
                        onClick={() => setTasks(prev => Math.min(3, prev + 1))}
                        disabled={tasks >= 3}
                        className={styles.counterBtn}
                        aria-label="Increase active tasks"
                      >
                        +
                      </button>
                    </div>
                    <span className={styles.taskLabel}>Active Tasks</span>
                  </div>
                </li>
                <li className={styles.feature}>
                  <span className={styles.featureIcon}><CheckIcon /></span>
                  <span>Updates every 48 hours, Monday–Friday</span>
                </li>
                <li className={styles.feature}>
                  <span className={styles.featureIcon}><CheckIcon /></span>
                  <span>24-hour first response SLA</span>
                </li>
                <li className={styles.feature}>
                  <span className={styles.featureIcon}><CheckIcon /></span>
                  <span>Pause or cancel anytime, no long-term contract</span>
                </li>
              </ul>

              <div className={styles.tagsGrid}>
                {capabilities.map(cap => (
                  <span key={cap} className={styles.tagPill}>{cap}</span>
                ))}
              </div>
            </div>

            <div className={styles.rightPane}>
              <div className={`${styles.priceCard} ${styles.priceCardRetainer}`} style={{ background: "var(--brand-orange)" }}>
                <div className={styles.priceCardTab} aria-hidden="true" />
                <div className={styles.priceCardAccent} aria-hidden="true" />
                <span className={styles.priceCardLogo} aria-hidden="true">tie<span className={styles.priceCardLogoDot}>.</span></span>
                <div className={styles.priceCardBottom}>
                  <span className={styles.priceLabel}>Monthly Retainer</span>
                  <span className={styles.price}>
                    {retainer.isCustom ? "Let's talk" : retainer.price}
                  </span>
                </div>
              </div>
              <div className={styles.ctaBlock}>
                <Button label="Submit Project" href="/start" variant="dark" size="md" className={styles.ctaBtn} />
                <Button label="Book Call" href="/book" variant="light" size="md" className={styles.ctaBtn} />
              </div>
            </div>
          </div>
          )}

        </div>
      </div>
    </section>
  );
}
