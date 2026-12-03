"use client";

import Link from "next/link";
import { useState, ReactNode } from "react";
import styles from "./faq.module.css";

interface FAQItem {
  question: string;
  answer: ReactNode;
}

const faqData: FAQItem[] = [
  {
    question: "What services do you offer?",
    answer: (
      <>
        <Link href="/services/branding" className={styles.faqLink}>Branding</Link>,{" "}
        <Link href="/services/product-design" className={styles.faqLink}>Product Design</Link>,{" "}
        <Link href="/services/web-design" className={styles.faqLink}>Web Design</Link>,{" "}
        <Link href="/services/development" className={styles.faqLink}>Development</Link>{" "}
        (front end and back end), and{" "}
        <Link href="/services/crm-automation" className={styles.faqLink}>CRM + Automation</Link>.{" "}
        Most projects combine a few of these, like a new brand and website, or a product
        designed and built from scratch. The{" "}
        <Link href="/services" className={styles.faqLink}>services page</Link> has the full breakdown.
      </>
    ),
  },
  {
    question: "Do you outsource any work?",
    answer:
      "No. I do the design and development myself, and I use AI coding tools the way a small team would, to write and test code faster. I review everything that ships. For photography or video, I work with assets you provide or recommend people I trust.",
  },
  {
    question: "How much does a website cost?",
    answer: (
      <>
        It depends on the scope. Custom websites generally start around $10,000, and web apps
        around $15,000. The{" "}
        <Link href="/#pricing" className={styles.faqLink}>pricing section</Link> has starting
        prices for each type of project, plus the monthly retainer.
      </>
    ),
  },
  {
    question: "How long does a typical project take?",
    answer:
      "A brand usually takes 2–3 weeks and a marketing website 3–4. Web apps and larger platforms ship in stages, so you're using working software within the first few weeks instead of waiting on one big launch. I'll give you a real timeline once I've read your brief.",
  },
  {
    question: "What do you build with?",
    answer:
      "Most of what I build runs on Next.js, React, and TypeScript, with Supabase Postgres for the database and auth, Stripe for payments, and Vercel or Google Cloud for hosting. AI features use the Anthropic and OpenAI APIs. I also work in WordPress, WooCommerce, and GoHighLevel, often to move a business off them.",
  },
  {
    question: "Can you work in an existing codebase or with my team?",
    answer: (
      <>
        Yes. On <Link href="/work/subtle-energy" className={styles.faqLink}>Subtle Energy</Link>{" "}
        I picked up a codebase another developer had started and built the platform from there.
        I can work inside your repo and conventions, alongside your developers or on my own. If
        you have separate systems that need to become one, migrations are a big part of my recent
        work, like moving 33,000+ orders off WooCommerce without losing a customer&apos;s history.
      </>
    ),
  },
  {
    question: "Do you work with startups or established companies?",
    answer:
      "Both. Startups usually need a brand, a website, or a product built from zero. Established companies usually need something they already have redesigned, rebuilt, or moved onto a better platform, like Subtle Energy's move off WordPress.",
  },
  {
    question: "How do I get started?",
    answer: (
      <>
        Head over to the <Link href="/start" className={styles.faqLink}>project planner</Link>{" "}
        and submit a project brief. I&apos;ll review your details and we can schedule a discovery 
        call to see if we&apos;re a good match for your next project.
      </>
    ),
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={styles.faqSection} id="faq">
      <div className={styles.faqInner}>
        {/* Two-column layout */}
        <div className={styles.faqGrid}>
          {/* Left: header */}
          <div className={styles.faqLeft}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              FAQ
            </span>
            <h2 className={styles.faqTitle}>
              The answers to
              <br />
              your questions.
            </h2>
          </div>

          {/* Right: accordion items */}
          <div className={styles.faqRight}>
            {faqData.map((item, index) => (
              <div
                key={index}
                className={`${styles.faqItem} ${
                  openIndex === index ? styles.faqItemOpen : ""
                }`}
              >
                <button
                  className={styles.faqTrigger}
                  onClick={() => toggle(index)}
                  aria-expanded={openIndex === index}
                >
                  <span>{item.question}</span>
                  <span
                    className={`${styles.faqIcon} ${
                      openIndex === index ? styles.faqIconOpen : ""
                    }`}
                  >
                    <ArrowIcon />
                  </span>
                </button>
                <div
                  className={`${styles.faqPanel} ${
                    openIndex === index ? styles.faqPanelOpen : ""
                  }`}
                >
                  <div className={styles.faqAnswer}>{item.answer}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
