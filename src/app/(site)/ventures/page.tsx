import type { Metadata } from "next";
import { VenturesHero, VentureSection } from "@/components/sections/VenturesPage";
import CallToAction from "@/components/sections/CallToAction";
import styles from "@/components/sections/ventures-page.module.css";

export const metadata: Metadata = {
  title: "Ventures - made by tie.",
  description: "Major startups and platforms built by Tie Allen.",
};

const VENTURES = [
  {
    label: "Scope Atlas",
    headline: "Mission control for building with AI.",
    image: "/projects/scope-atlas/marketing-hero.webp",
    body: "Scope Atlas turns an idea or a GitHub repo into a plan of modules, tasks, and acceptance criteria. Coding agents read and update that plan over MCP, and cloud runs build tasks in a sandbox and open a pull request.",
    primaryCTA: { label: "Visit Scope Atlas", href: "https://scopeatlas.app", external: true },
    // Case study hidden for now; the primary CTA goes to scopeatlas.app.
    // secondaryCTA: { label: "View Build Story", href: "/work/scope-atlas" },
    info: [
      { label: "Status", value: "Live" },
      { label: "Platform", value: "Developer Tools / AI Agents" },
    ],
  },
  {
    label: "Vizon OS",
    headline: "The Intelligent Workspace.",
    image: "/projects/vizon-os/tasks-kanban.png",
    body: "The operating system for modern business. Vizon OS unifies strategy, execution, and AI to provide a single source of truth for your entire operation.",
    primaryCTA: { label: "Visit Vizon OS", href: "https://vizonos.com", external: true },
    secondaryCTA: { label: "View Build Story", href: "/work/vizon-os" },
    info: [
      { label: "Status", value: "Live & Scaling" },
      { label: "Platform", value: "Business OS / CRM" },
    ],
  },
  {
    label: "LoreTorch",
    headline: "Infinite Worlds, AI-Powered.",
    image: "/assets/loretorch-hero.png",
    body: "Revolutionizing the virtual tabletop (VTT) space with Aris. We're building the future of digital engagement through rich lore and interactive AI-driven experiences.",
    primaryCTA: { label: "Launch App", href: "https://loretorch.com", external: true },
    secondaryCTA: { label: "View UX Case Study", href: "/work/loretorch" },
    info: [
      { label: "Status", value: "In Development" },
      { label: "Platform", value: "Storytelling / Narrative" },
    ],
  },
];

export default function VenturesPage() {
  return (
    <main>
      <VenturesHero />
      <div className={styles.divider} />
      {VENTURES.map((venture) => (
        <VentureSection key={venture.label} {...venture} />
      ))}
      <CallToAction href="/start" />
    </main>
  );
}
