import type { Metadata } from "next";
import ProjectHero from "@/components/sections/ProjectHero";
import CaseStudyIntro from "@/components/sections/CaseStudyIntro";
import CaseStudySplitContent from "@/components/sections/CaseStudySplitContent";
import CaseStudyDeliverables from "@/components/sections/CaseStudyDeliverables";
import CaseStudyChapter from "@/components/sections/CaseStudyChapter";
import CaseStudyFeature from "@/components/sections/CaseStudyFeature";
import CaseStudyGallery from "@/components/sections/CaseStudyGallery";
import CaseStudyStatsCard from "@/components/sections/CaseStudyStatsCard";
import CaseStudyFlow from "@/components/sections/CaseStudyFlow";
import CaseStudyFunnel from "@/components/sections/CaseStudyFunnel";
import CallToAction from "@/components/sections/CallToAction";
import PhoneMockup from "@/components/sections/PhoneMockup";
import { mediaExists, type MediaSpec } from "@/components/sections/CaseStudyMedia";

export const metadata: Metadata = {
  title: "Subtle Energy - made by tie.",
  description:
    "Subtle Energy moved off WordPress and WooCommerce onto a custom Next.js, Supabase, and Stripe platform. I led the migration, then built the member area, the admin and coaching automation, iOS and Android apps, the quiz funnel, and AI support.",
};

/*
 * Screenshots live in /public/projects/subtle-energy/. Each slot below looks
 * for <name>.mp4, .webm, .webp, .png, then .jpg, so a video or a still both
 * work. A missing file shows a labeled placeholder in dev and is left out in
 * production. Use a test account: no real customer data in any shot.
 *
 * The public storefront kept its WordPress-era design through the migration
 * (not Tie's design), so it's deliberately not shown here.
 */
const DIR = "/projects/subtle-energy";
const EXTENSIONS = ["mp4", "webm", "webp", "png", "jpg"];

function shot(name: string, spec: Omit<MediaSpec, "src">): MediaSpec {
  const found = EXTENSIONS.map((ext) => `${DIR}/${name}.${ext}`).find(mediaExists);
  return { src: found ?? `${DIR}/${name}.webp`, ...spec };
}

export default function SubtleEnergyCaseStudy() {
  const heroImage = mediaExists(`${DIR}/hero.webp`) ? `${DIR}/hero.webp` : `${DIR}/quiz.webp`;
  // Taking the quiz (streamed from Mux).
  const quizMedia: MediaSpec = {
    src: `${DIR}/quiz-flow.mov`,
    alt: "Taking the Superconscious Creator assessment, from the first question to the result",
    // The recording ends in a white page footer; crop it off the bottom.
    aspectRatio: "2010/1740",
    objectPosition: "center top",
  };

  return (
    <>
      <ProjectHero
        title="From WordPress and WooCommerce to one custom platform."
        tags={["Platform Migration", "Full-Stack Development", "AI Features", "Mobile Apps", "Lead Generation"]}
        image={heroImage}
        imagePosition="center 62%"
      />

      <CaseStudyIntro
        headline="I moved Subtle Energy off WordPress onto a custom platform, then built everything the business runs on behind the login."
        description="Subtle Energy Sciences sells digital wellness programs, a flagship four-week course with live cohort calls, and 1-on-1 coaching. It ran on WordPress, WooCommerce, Elementor, and a stack of plugins, with the course on a separate platform and support handled over email."
        description2="The rebuild started in May 2026 with a new monorepo and the first public pages. I joined in June and have led it since: the data migration and cutover, then the member area, admin, apps, funnels, and AI. The storefront kept its existing design through the move, so this page is about the systems behind it."
        client="Subtle Energy Sciences"
        industry="Wellness / Ecommerce & Online Courses"
        timeline="June 2026 – present"
      />

      {/* 01 — Migration */}
      <CaseStudyChapter
        number="01"
        eyebrow="Migration"
        heading="Off WordPress without losing an order, a download, or a link"
        intro="Years of orders, customers, and downloads had to move to a new stack while the store kept selling. Past buyers needed to sign in and find everything they'd paid for, and every link in every old email needed to keep working."
      />
      <CaseStudyStatsCard
        title="The migration in numbers"
        stats={[
          { value: "33,154", label: "Orders migrated", detail: "The full WooCommerce history, 100% reconciled" },
          { value: "9,805", label: "Customer accounts", detail: "Past buyers sign in with a magic link" },
          { value: "29,589", label: "Access records", detail: "Every past purchase still unlocks its downloads" },
          { value: "260+", label: "Pages moved", detail: "Products, blog posts, and 75 download pages at their original URLs" },
          { value: "664", label: "Files mapped", detail: "Across 55 AWS S3 buckets, each checked before launch" },
          { value: "35", label: "Admin screens", detail: "A custom back office in place of the WordPress dashboard" },
        ]}
        notes={[
          "I rewrote the import against the live WooCommerce data, rehearsed it with dry runs, and reconciled every order before cutover. Each purchase became an access record, so past buyers find everything they ever bought, and 3,833 returning customers were linked to their Stripe records so their saved cards still work.",
          "Downloads stayed on the existing S3 buckets behind signed links. The 75 download pages were rebuilt as data-driven pages at their exact old URLs, so years of emailed links kept working. Payments moved to Stripe in July 2026.",
        ]}
      />

      {/* 02 — Member experience */}
      <CaseStudyChapter
        number="02"
        eyebrow="Member experience"
        heading="One signed-in home for the course, the community, and daily practice"
        intro="Members find everything they own in one place: downloads, the course, the community, coaching, and support. What each person can see is decided by what they've bought, and it's enforced in the database with row-level security, not just hidden in the interface."
      />
      <CaseStudyFeature
        eyebrow="Course"
        heading="The flagship course, rebuilt as a course platform"
        body="From Frustration to Flow runs in a course area I built: 9 modules and 143 lessons with Mux video, transcripts and PDF resources, progress carried over from the old course platform, and access by tier for DIY, group, and VIP students."
        body2="Live cohorts run on top of it: enrollment windows, kickoff and reminder emails for every call, a replay area laid out week by week, and 1-on-1 booking for VIP students."
      />
      <CaseStudyGallery
        layout="bento"
        items={[
          shot("ses-course-lesson-page", {
            alt: "Course lesson with the video, a mark-complete button, and the module's lesson list with progress",
            frame: "browser",
          }),
          shot("ses-course-home", {
            alt: "Course home with the course description, a progress ring, and the next lesson to continue",
            frame: "browser",
            objectPosition: "left top",
          }),
          shot("ses-lessonplan", {
            alt: "Module lesson list with completed lessons, the next lesson highlighted, and lesson lengths",
            objectPosition: "left top",
          }),
        ]}
      />
      <CaseStudyFeature
        eyebrow="Community"
        heading="A private community, scoped by course tier"
        body="Members get spaces for their tier and cohort, posts and comments with photos, direct messages, a member directory, and notification settings with email digests."
        body2="The team manages spaces, posts announcements to the whole course or one tier with an optional email blast, and schedules cohort calls on the community calendar."
        mediaPosition="left"
        media={shot("ses-community", {
          alt: "Community discussion feed with channels by tier and cohort, a pinned post, and recently active members",
          frame: "browser",
          hint: "A community space: posts, comments, and the space list",
        })}
      />
      <CaseStudyFeature
        eyebrow="AI sessions"
        heading="Personal intentions, drafted with AI and practiced in guided sessions"
        body="Members describe what they're working on, and Claude drafts intention statements in the course's own wording. Every line is checked against the method's rules before a member sees it. If what someone writes suggests they're in crisis, the tool shows support resources instead of generating anything."
        body2="A guided session then paces the practice. Members choose how many rounds and how many times to say “deeply,” and a full-screen view walks them through it line by line, with a pause after each, by tap or keyboard."
        media={{
          src: `${DIR}/intention-session.mov`,
          alt: "A guided intention session: choosing rounds, then practicing line by line in a full-screen view",
          frame: "browser",
        }}
      />
      <CaseStudyFeature
        eyebrow="Practice tracker"
        heading="A daily rhythm members can see"
        body="Each intention gets practice times, and the day lays out as a timeline: what's up next, what's done, and what's later. Members tap a session to begin it."
        body2="Cards for each intention show the next session, today's progress, and the past week, alongside a streak and weekly totals across all of them."
        mediaPosition="left"
      />
      <CaseStudyGallery
        layout="bento"
        items={[
          shot("ses-intentions", {
            alt: "Practice dashboard: today's progress, streak, last session, and a timeline of today's sessions",
          }),
          shot("ses-intention-card", {
            alt: "An intention card with the statement, next session, today's rounds, and the past week",
            objectPosition: "65% top",
          }),
        ]}
      />
      <CaseStudyFeature
        eyebrow="Activations"
        heading="Recorded activations, sold one by one and played in the member area"
        body="Activations are Eric's recorded sessions, each with its own sales page. Buying one grants an entitlement like any other product, so it unlocks in the member area on the web and in the mobile app. Recordings stream from Mux with signed playback tokens for each member."
        body2="The player is built for a session that runs up to an hour. Members choose 15 or 30 minutes, the full recording, or Repeat. In the browser it keeps the screen awake and shows on the lock screen; in the app, native audio keeps playing with the screen off. The section is in beta ahead of launch."
      />
      <CaseStudyGallery
        columns={2}
        items={[
          shot("ses-activations", {
            alt: "Activations library: the member's activation with a play button, and more to explore",
            aspectRatio: "2336/1598",
            objectPosition: "center top",
          }),
          shot("ses-activation-player", {
            alt: "Activation player with a timer and 15 min, 30 min, full hour, and repeat options",
            aspectRatio: "2336/1598",
          }),
        ]}
      />

      {/* 03 — Admin & automation */}
      <CaseStudyChapter
        number="03"
        eyebrow="Admin & automation"
        heading="A back office the team runs the business from"
        intro="The WordPress dashboard and its plugins were replaced by an admin built around how the team actually works: orders, customers, courses, coaching, support, and reporting in one place."
      />
      <CaseStudyFeature
        stacked
        eyebrow="Orders & customers"
        heading="Orders, refunds, and customer records in one admin"
        body="Orders from both systems sit in one list, with Stripe refunds handled in the app. A customer's profile shows their orders and everything they have access to, and the team can grant or revoke access, change an email, or set a password by hand."
        body2="Products, coupons, cohorts, coaching, community spaces, support, push notifications, the quiz, and account deletion requests are all managed here too. Reports show revenue, paid orders, average order value, refunds, and order-bump uptake for any date range."
      />
      <CaseStudyGallery
        layout="row"
        items={[
          shot("ses-admin-nav", {
            alt: "Admin navigation: dashboard, orders, customers, products, coupons, courses, cohort, coaching, community, support, push, account deletions, reports, and quiz",
            aspectRatio: "590/1368",
          }),
          shot("ses-admin-reports", {
            alt: "Admin reports: date range presets, revenue and order totals, and revenue by day",
            aspectRatio: "2300/1692",
          }),
        ]}
      />
      <CaseStudyFeature
        stacked
        eyebrow="Coaching automation"
        heading="From a Zoom recording to a client summary in a few minutes"
        body="Eric's coaching calls are recorded on Zoom. Pasting a recording link pulls in the transcript, and Claude extracts every intention he gave, each question and answer, the themes, and anything he promised to send. He approves each intention before it's saved to a knowledge base he can search during live calls."
        body2="From the same extraction, Claude drafts a summary written to the client: what they worked on, their intentions and how to use them, practice assignments, key points, and next steps. Eric edits it, and one click emails it with a branded PDF attached. Each call's page shows which step it's on and what to do next, and every call is tracked against the client's coaching package so it can't be counted twice."
        media={shot("ses-1on1", {
          alt: "A 1-on-1 coaching call in the admin: call added, extract, review, and breakdown done, the email next, with tabs for intentions, notes and Q&A, the client breakdown, and the transcript",
        })}
      />
      <CaseStudyFlow
        label="Coaching call automation, from Zoom recording to client email"
        steps={[
          { title: "Zoom recording", detail: "Paste the share link and the transcript is pulled in" },
          { title: "AI extraction", detail: "Claude returns intentions, Q&A, themes, and follow-ups as structured data" },
          { title: "Coach review", detail: "Eric approves or edits each intention before it's saved" },
          { title: "Knowledge base", detail: "Every call becomes searchable during live sessions" },
          { title: "Client summary", detail: "Overview, intentions, practice, key points, next steps" },
          { title: "PDF + email", detail: "Sent from Eric with a branded PDF and the recording link" },
        ]}
        caption="The slow AI steps run in the background after the request returns, and the page updates itself over Supabase Realtime when they finish."
      />

      {/* 04 — Apps */}
      <CaseStudyChapter
        number="04"
        eyebrow="Mobile apps"
        heading="iPhone and Android apps from the same codebase"
        intro="I built the member area so it could run inside native apps as well as the browser. One Expo codebase builds both apps, and the screens inside them are the live member area, so a website deploy updates the apps without a store release."
      />
      <CaseStudyFeature
        heading="Native where it matters, the web everywhere else"
        body="Native code handles what a web page can't do well: audio that keeps playing with the screen locked, with lock-screen and headphone controls, a sleep timer, and A-B looping; saving files to Photos; and push notifications, sent automatically or by the team from the admin."
        body2="Purchases stay on the website, so there's no app store cut, and the website decides what the app may show about buying in each country, so store rule changes don't need an app update. The apps are in testing ahead of their store release."
        aside={
          <PhoneMockup
            src={shot("app-screen", { alt: "" }).src}
            alt="The Subtle Energy app on iPhone"
            hint="One phone screenshot of the app"
          />
        }
      />
      {/* App store screenshots go here later (Tie, Dec 3 2026).
      <CaseStudyGallery
        panel
        columns={3}
        columnsSmall={2}
        items={[
          shot("app-home", { alt: "Subtle Energy app: member home", frame: "phone", hint: "Phone: member home" }),
          shot("app-audio", { alt: "Subtle Energy app: audio player", frame: "phone", hint: "Phone: audio player" }),
          shot("app-course", { alt: "Subtle Energy app: course or community", frame: "phone", hint: "Phone: course or community" }),
        ]}
      />
      */}

      {/* 05 — Lead generation */}
      <CaseStudyChapter
        number="05"
        eyebrow="Lead generation"
        heading="A quiz funnel built into the platform"
        intro="The quiz is the top of the funnel for the flagship course. It used to be an embedded third-party quiz feeding a generic email sequence. Now it's part of the platform, and every step from first answer to purchase is measured."
      />
      <CaseStudyFeature
        eyebrow="Interactive quiz"
        heading="The Superconscious Creator assessment"
        body="I rebuilt the quiz natively and designed it as a dark, minimal assessment. Ten questions place each person on one of four levels, and the email form unlocks their full result and saves them a seat at the next masterclass."
        body2="Every opt-in saves the answers and the result to Postgres and tags the contact in the CRM. Bot traffic is filtered, ad conversions go to Meta's Conversions API from the server, and an admin dashboard shows the funnel step by step, from page view to purchase, split by traffic source."
        media={quizMedia}
      />
      <CaseStudyFeature
        eyebrow="Post-quiz funnel"
        heading="The follow-up splits on the result"
        body="Each result gets its own first three emails, written to where that person is. Then the four paths merge into seven shared emails, with the first offer on day six, and anyone who buys leaves the sequence."
      />
      <CaseStudyFunnel
        label="Post-quiz funnel: quiz, opt-in, four result-specific email tracks, a shared sequence, and the exits"
        entry={[
          { title: "Quiz", detail: "Ten questions place each person on one of four levels" },
          { title: "Email opt-in", detail: "Unlocks the full result and saves a masterclass seat" },
          { title: "Saved and tagged", detail: "Answers and result go to Postgres, and the CRM tags the contact by result" },
        ]}
        branchLabel="Emails 1–3 · written for each result"
        branches={[
          { level: "Level 1", name: "Survival-Mode Striver" },
          { level: "Level 2", name: "Subconscious Re-Programmer" },
          { level: "Level 3", name: "Threshold Glimpser" },
          { level: "Level 4", name: "Emerging Superconscious Creator" },
        ]}
        branchEmails={[
          { day: "Day 0", label: "What this result means" },
          { day: "Day 2", label: "Eric's story, through their lens" },
          { day: "Day 4", label: "The first step of the method" },
        ]}
        coreLabel="Emails 4–10 · shared by every result"
        core={[
          { day: "Day 6", label: "First offer", highlight: true },
          { day: "Day 8", label: "Proof" },
          { day: "Day 10", label: "Teaching" },
          { day: "Day 12", label: "Objection" },
          { day: "Day 14", label: "Tipping point" },
          { day: "Day 16", label: "Objection" },
          { day: "Day 18", label: "Close" },
        ]}
        outcomes={[
          { title: "Finishes the sequence", detail: "Moves to the main list: weekly emails and invitations to masterclasses and cohorts" },
          { title: "Buys the course", detail: "Purchase tags from the Stripe webhook take them out of the sequence", tone: "exit" },
        ]}
      />
      {/* Masterclass section hidden for now (Tie, Dec 3 2026). Restore by
          uncommenting; it still needs a masterclass screenshot.
      <CaseStudyFeature
        eyebrow="Masterclass launches"
        heading="Masterclasses that feed each course launch"
        body="Each launch runs on masterclass pages I built: registration with a calendar invite, a countdown to the live session, a replay page with a 48-hour offer, and its own checkout. Quiz takers are offered a seat as soon as they opt in."
        body2="I also moved the CRM. 60,000+ contacts were cleaned down to 10,500 real customers and engaged leads, 10,000+ bot sign-ups were removed, purchase history came over as tags, and everyone who had unsubscribed stayed suppressed."
        media={shot("masterclass", {
          alt: "Masterclass registration or replay page",
          hint: "Optional: the masterclass registration or replay page",
        })}
        mediaPosition="left"
      />
      */}

      {/* 06 — Support */}
      <CaseStudyChapter
        number="06"
        eyebrow="Support"
        heading="AI support that knows each customer's account"
        intro="Seven months of support email showed the same few problems over and over: downloads, logins, refunds, and how-to questions. About 60% of it could be handled automatically, and the rest needed to reach a person with the full context attached."
      />
      <CaseStudyFeature
        eyebrow="AI chat"
        heading="Answers from the customer's own orders and downloads"
        body="The assistant runs on Claude and answers from the customer's own orders, downloads, and subscriptions through permission-scoped tools, backed by a knowledge base tuned against real customer wording."
        body2="Answers come back as cards with the next step built in: a download link, the full library, the billing portal. Suggested prompts cover the most common problems, and the team's own view of the chat adds sales summaries, customer lookup, and recent errors."
        // The three support images are coded mockups with sample data, built
        // from the real components: docs/case-study-mockups/subtle-energy/.
        media={shot("support-chat", {
          alt: "Two support chats. A member says their download isn't working; the assistant explains right-click and Save Link As, then lists the downloads on their account with Open buttons and View full library. Beside it, the team's admin assistant looks up a customer by email and shows their purchases and recent orders.",
        })}
      />
      <CaseStudyFeature
        stacked
        eyebrow="Tickets"
        heading="From chat to ticket without repeating anything"
        body="When a question needs a person, the chat opens a ticket with the whole conversation attached. Customers follow it in their own portal, and the team works from a queue with priorities and response-time tracking."
        body2="Internal notes are kept from customers by database security rules, not just by the interface, and the team keeps the knowledge base the assistant searches up to date."
      />
      <CaseStudyGallery
        layout="row"
        items={[
          shot("support-escalation", {
            alt: "The chat after a member reports a double charge: the assistant shows both payments, says it can't decide refunds itself, and confirms ticket #1042 was created with the conversation attached",
            aspectRatio: "368/544",
          }),
          shot("support-tickets", {
            alt: "Ticket #1042 in the admin: the chat transcript, the member's message, an internal note marked not visible to the customer, and the reply, with status, priority, category, source, and first-response time",
            aspectRatio: "1000/781",
          }),
        ]}
      />

      <CaseStudyDeliverables
        description="One codebase and one database for the whole business: web, mobile, admin, and AI."
        categories={[
          {
            category: "Platform",
            items: [
              "Next.js 16 + React 19 monorepo on Vercel",
              "Supabase Postgres, Auth, Storage, and Realtime",
              "Row-level security on every table",
              "Stripe checkout, installments, BNPL",
            ],
          },
          {
            category: "Members",
            items: [
              "Course platform with cohorts and tiers",
              "Private community and messaging",
              "AI-drafted intentions and guided practice",
              "iOS + Android apps from one Expo codebase",
            ],
          },
          {
            category: "Admin & AI",
            items: [
              "35-screen admin with Stripe refunds",
              "Zoom-to-Claude coaching pipeline",
              "Claude support assistant with account tools",
              "Ticketing with a customer portal",
            ],
          },
          {
            category: "Growth",
            items: [
              "Native quiz with funnel analytics",
              "Result-segmented email follow-up",
              "Masterclass registration, replay, and offers",
              "Meta Conversions API, CRM sync",
            ],
          },
        ]}
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• For your team"
        heading="Consolidating a live business onto one platform"
        body="Migrations like this fail on the details: old links, past buyers' access, payments, and the support load while everything moves. Each of those was planned and rehearsed before cutover, and I'm still the developer on the platform, shipping every week."
        body2="It's the work I'd bring to any team with products spread across too many systems: map what exists, move it without breaking what customers rely on, then build web, mobile, and AI features on one foundation."
      />

      <CallToAction href="/hire" />
    </>
  );
}
