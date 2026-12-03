import type { Metadata } from "next";
import ServicePageHero from "@/components/sections/ServicePageHero";
import ServiceCapabilities from "@/components/sections/ServiceCapabilities";
import ServiceBreakdown from "@/components/sections/ServiceBreakdown";
import ServiceImageSplit from "@/components/sections/ServiceImageSplit";
import ServiceImageSplitReverse from "@/components/sections/ServiceImageSplitReverse";
import ProjectSlider from "@/components/sections/ProjectSlider";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Development - made by tie.",
  description:
    "Front-end and back-end development: SaaS products, custom web apps, ecommerce, course platforms, AI features, and cloud deployment.",
};

export default function DevelopmentPage() {
  return (
    <main>
      <ServicePageHero
        titleLines={[
          "Development.",
          "Front end, back end,",
          "cloud, and AI.",
        ]}
        boldLineIndex={0}
      />
      <ServiceCapabilities
        eyebrow="Development"
        headline={`Software built\naround how\nyou work.`}
        subhead="I build production software: SaaS products, custom web apps, ecommerce, and the infrastructure around them. The front end in Next.js and React, the back end in Postgres and Supabase, plus payments, auth, AI features, and deployment, all in the same project."
        capabilities={[
          "SaaS Products",
          "Custom Web Apps",
          "Front-End Development",
          "Back-End Development",
          "APIs + Integrations",
          "Ecommerce Platforms",
          "Courses + Memberships",
          "AI Features",
          "Cloud + Deployment",
        ]}
      />
      <ServiceImageSplit
        headline="Software built around the product, not the other way around."
        body="Off-the-shelf tools make you work the way they work. When a business outgrows its plugins, I build the platform it actually needs and move the data over, the way Subtle Energy moved off WordPress and WooCommerce."
        checkpoints={[
          "Built around your workflows and data",
          "Modern stack: Next.js, Postgres, Vercel",
        ]}
        cta={{ label: "Start your project", href: "/start" }}
        image={{ src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1800&q=80", alt: "Custom development work" }}
      />
      <ServiceBreakdown
        headline="Custom platforms, built to your spec."
        subhead="SaaS products, internal tools, ecommerce, and course platforms, built to fit how the business actually runs."
        cta={{ label: "Get in touch today", href: "/start" }}
        items={[
          {
            title: "Custom Web Apps",
            description: "Web apps built around your workflows: dashboards, internal tools, and customer-facing platforms.",
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
          },
          {
            title: "Ecommerce Platforms",
            description: "Custom storefronts and checkout on Stripe, with subscriptions, payment plans, and customer accounts you fully own.",
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
          },
          {
            title: "Courses + Memberships",
            description: "Courses, gated content, and community spaces, with video hosting, member tiers, and admin tools built in.",
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
          },
          {
            title: "SaaS Products",
            description: "SaaS products from first prototype to production: accounts, billing, teams, and the admin tools to run it.",
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10a6 6 0 0 0-11.74-2A4 4 0 0 0 3 16h15a4 4 0 0 0 0-6z"/></svg>,
          },
          {
            title: "API + Integrations",
            description: "Custom APIs and third-party integrations that connect your platform to the tools your business depends on.",
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
          },
          {
            title: "AI + Cloud",
            description: "AI features built into the product, like support assistants, transcript extraction, and coding agents, with the cloud setup to run them.",
            icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></svg>,
          },
        ]}
      />
      {/* <ProjectSlider
        eyebrow="My Work"
        headline={`My favourite\nDevelopment Projects`}
        cta={{ label: "View my work", href: "/work" }}
        projects={[
          {
            title: "YULI",
            client: "YULI",
            year: "2024",
            tags: ["Development"],
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1800&q=80",
            href: "/work/yuli",
          },
          {
            title: "BCH Devcon",
            client: "BCH Devcon",
            year: "2024",
            tags: ["Development"],
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1800&q=80",
            href: "/work/bch-devcon",
          },
          {
            title: "Blue Divine Aesthetics",
            client: "Blue Divine Aesthetics",
            year: "2024",
            tags: ["Development"],
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1800&q=80",
            href: "/work/blue-divine-aesthetics",
          },
          {
            title: "CI² Aviation",
            client: "CI² Aviation",
            year: "2024",
            tags: ["Development"],
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1800&q=80",
            href: "/work/ci2-aviation",
          },
          {
            title: "Expose Hair",
            client: "Expose Hair",
            year: "2024",
            tags: ["Development"],
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1800&q=80",
            href: "/work/expose-hair",
          },
        ]}
      /> */}
      <CallToAction href="/start" />
      <ServiceImageSplitReverse
        headline="Designed and built by the same person."
        body="No offshore team and no handoffs. I do the UX, the interface, the architecture, and the build. AI coding tools speed up the typing, and I review everything that ships. You talk directly to the person making the decisions."
        checkpoints={[
          "Designed, built, and reviewed by me",
          "A direct line, no account managers",
        ]}
        cta={{ label: "See my work", href: "/work" }}
        image={{ src: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1800&q=80", alt: "Development craft detail" }}
      />
    </main>
  );
}
