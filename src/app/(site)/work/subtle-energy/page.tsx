import type { Metadata } from "next";
import ProjectHero from "@/components/sections/ProjectHero";
import CaseStudyIntro from "@/components/sections/CaseStudyIntro";
import CaseStudySplitContent from "@/components/sections/CaseStudySplitContent";
import CaseStudyImageGrid from "@/components/sections/CaseStudyImageGrid";
import CaseStudyDeviceShowcase from "@/components/sections/CaseStudyDeviceShowcase";
import CaseStudyDeliverables from "@/components/sections/CaseStudyDeliverables";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Subtle Energy - made by tie.",
  description:
    "Subtle Energy moved off WordPress and WooCommerce onto a custom Next.js, Supabase, and Stripe platform. I led the migration, then built the course platform, member community, AI support with ticketing, coaching tools, and admin.",
};

// Screenshots are of public pages only. Member-area shots (course player,
// community, support chat, ticket queue, admin) need a test account with no
// real customer data visible before they go on this page.

export default function SubtleEnergyCaseStudy() {
  return (
    <>
      <ProjectHero
        title="From WordPress and WooCommerce to one custom platform."
        tags={[
          "Platform Migration",
          "Full-Stack Development",
          "Ecommerce",
          "Course Platform",
          "AI Features",
        ]}
        image="/projects/subtle-energy/home-hero.webp"
      />

      <CaseStudyIntro
        headline="I moved Subtle Energy off WordPress onto a custom platform, then built its courses, community, support, and AI features on top."
        description="Subtle Energy Sciences sells digital wellness programs, a flagship four-week course with live cohort calls, and coaching. The business ran on WordPress, WooCommerce, Elementor, and a stack of plugins, with the course on a separate platform."
        description2="The rebuild started in May 2026 with a new monorepo and a first storefront. I joined in June and have led it since: the data migration and cutover, then every system the business has added."
        client="Subtle Energy Sciences"
        industry="Wellness / Ecommerce & Online Courses"
        timeline="June 2026 – present"
      />

      <CaseStudyImageGrid
        columns={2}
        images={[
          {
            src: "/projects/subtle-energy/course-sales.webp",
            alt: "From Frustration to Flow course sales page on subtle.energy",
            span: "wide",
            aspectRatio: "16/10",
            display: "screenshot",
          },
        ]}
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Migration"
        heading="Every order, customer, and download moved over and reconciled"
        body="I migrated the full WooCommerce history, 33,000+ orders and about 10,000 customers, into Supabase Postgres with every order reconciled, and turned each purchase into an access record. Past buyers sign in with a magic link and find everything they ever bought."
        body2="Downloads stayed on the existing AWS S3 buckets. I mapped 664 files across 55 per-product buckets, rebuilt 75 download pages at their original URLs so years of emailed links kept working, and checked every file against S3 before launch. Payments moved to Stripe in July 2026."
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Commerce"
        heading="Checkout, payment plans, and an admin the team runs the business from"
        body="Stripe powers an on-domain checkout with promo codes, buy now, pay later, and installment plans for the course, plus pay-the-difference upgrades between course tiers."
        body2="The admin covers orders with in-app refunds, customers, products, coupons, course students and their tiers, coaching clients, quiz results, and reporting."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudyDeviceShowcase
        type="desktop"
        desktopImage="/projects/subtle-energy/home-top.webp"
        desktopAlt="subtle.energy home page"
        scrollable
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Courses"
        heading="A custom course platform for the flagship program"
        body="The four-week From Frustration to Flow course runs in a course area I built: 9 modules and 143 lessons with Mux video, transcripts and PDF resources, progress carried over from the old course platform, and access by tier for DIY, group, and VIP students."
        body2="Live cohorts run on top of it: enrollment windows, kickoff and reminder emails for every call, a replay area laid out week by week, and 1-on-1 booking for VIP students."
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Community"
        heading="A private member community, scoped by course tier"
        body="Members get spaces scoped to their tier and cohort, posts and comments with photos, direct messages, a member directory, and notification preferences with email digests."
        body2="Admins manage spaces, post announcements to the whole course or a single tier with an optional email blast, schedule cohort calls on the community calendar, and get notified when members post or comment."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• AI Support & Ticketing"
        heading="A support assistant that knows what each customer owns"
        body="A review of seven months of support email found most of it was download problems, login trouble, refunds, and how-to questions, and that about 60% could be handled automatically. I built an assistant on Claude that answers from the customer's own orders, downloads, and subscriptions through permission-scoped tools, backed by a knowledge base tuned against real customer wording."
        body2="When a question needs a person, the chat opens a ticket with the whole conversation attached. The ticket system has a customer portal, an admin queue with priorities and response-time tracking, and internal notes that database security rules keep hidden from customers."
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• AI Coaching Tools"
        heading="Coaching calls turned into a searchable knowledge base"
        body="Coaching calls are recorded on Zoom. A pipeline I built pulls the transcripts and has Claude extract intentions, questions and answers, and themes as structured data, so the coach can search across every call and send clients a session summary as a PDF."
        body2="For members, an Intentions tool uses Claude to turn a short questionnaire into personal intention statements grounded in the course material. Every line is checked against the method's rules before a member sees it."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudyImageGrid
        columns={2}
        images={[
          {
            src: "/projects/subtle-energy/quiz.webp",
            alt: "Superconscious Creator assessment quiz on subtle.energy",
            span: "wide",
            aspectRatio: "16/10",
            display: "screenshot",
          },
        ]}
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Funnels & CRM"
        heading="Quiz funnels, masterclasses, and a CRM cleaned up"
        body="I built the native quiz funnels and the masterclass and webinar flows that feed each course launch: registration, replay pages, countdown offers, and the email sequences around them."
        body2="I also moved the CRM. 60,000+ contacts were cleaned down to 10,500 real customers and engaged leads in GoHighLevel. 10,000+ bot sign-ups were removed, purchase history came over as tags, and everyone who had unsubscribed stayed suppressed."
      />

      <CaseStudyDeliverables
        description="One codebase and one database for the whole business, built on a modern stack the team owns."
        categories={[
          {
            category: "Platform",
            items: [
              "Next.js 16 + React 19 monorepo on Vercel",
              "Supabase Postgres, Auth, Storage, and Realtime",
              "Row-level security on customer data",
              "AWS S3 signed downloads, Mux video",
            ],
          },
          {
            category: "Commerce",
            items: [
              "WooCommerce history migrated and reconciled",
              "Stripe checkout, installments, BNPL",
              "Operational admin and reporting",
              "GoHighLevel CRM sync",
            ],
          },
          {
            category: "Members",
            items: [
              "Course platform with cohorts and tiers",
              "Private community and messaging",
              "Customer portal and support tickets",
              "Resend + React Email lifecycle emails",
            ],
          },
          {
            category: "AI",
            items: [
              "Claude support assistant with account tools",
              "Support knowledge base search",
              "Coaching transcript extraction",
              "Member intention generator",
            ],
          },
        ]}
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Where it stands"
        heading="One platform instead of a plugin stack"
        body="The business now runs on one codebase and one database it owns: storefront, checkout, downloads, courses, community, support, coaching, and admin, instead of WordPress, a plugin for every job, and a separate course platform."
        body2="I'm still the developer on it, shipping every week: course launches, sales, emails, and new features as the business needs them. iOS and Android apps on the same backend are in progress."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• For your team"
        heading="Consolidating a live business onto one platform"
        body="Migrations like this fail on the details: old links, past buyers' access, payments, and the support load while everything moves. Each of those was planned and checked before cutover."
        body2="It's the work I'd bring to any team with products spread across too many systems: map what exists, move it without breaking what customers rely on, and then build on one foundation."
      />

      <CaseStudyImageGrid
        columns={2}
        images={[
          {
            src: "/projects/subtle-energy/ses-logo-white.svg",
            alt: "Subtle Energy Sciences logo",
            aspectRatio: "16/9",
            display: "logo",
            bg: "#0F8077",
          },
          {
            src: "/projects/subtle-energy/home-hero.webp",
            alt: "subtle.energy home page hero",
            display: "screenshot",
          },
        ]}
      />

      <CallToAction href="/hire" />
    </>
  );
}
