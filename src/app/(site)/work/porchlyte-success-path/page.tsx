import type { Metadata } from "next";
import ProjectHero from "@/components/sections/ProjectHero";
import CaseStudyIntro from "@/components/sections/CaseStudyIntro";
import CaseStudySplitContent from "@/components/sections/CaseStudySplitContent";
import CaseStudyDeviceShowcase from "@/components/sections/CaseStudyDeviceShowcase";
import CaseStudyDeliverables from "@/components/sections/CaseStudyDeliverables";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "PorchLyte Success Path - made by tie.",
  description:
    "PorchLyte's Social Media Success Path turns a real estate marketing course into a guided path: a diagnostic picks each agent's next step, and an AI coach helps with every task. I designed and built the product, the AI layer, and the WordPress membership integration.",
};

// Screenshots come from the real app running locally with a sample member
// and a sample AI reply. No PorchLyte member data is shown.

export default function PorchLyteSuccessPathCaseStudy() {
  return (
    <>
      <ProjectHero
        title="A real estate marketing course with an AI coach on every task."
        tags={[
          "Product Design",
          "Full-Stack Development",
          "AI Features",
          "Membership Integration",
        ]}
        image="/projects/porchlyte-success-path/workspace.webp"
        imagePosition="center top"
      />

      <CaseStudyIntro
        headline="I turned PorchLyte's social media course into a guided path: a short diagnostic finds where each agent should start, and an AI coach helps them finish each task."
        description="PorchLyte teaches real estate agents to market themselves on social media and turn that attention into clients. Its Social Media Success Path course was a set of lesson pages in the member hub, and members decided for themselves where to start and what to do next."
        description2="I designed and built the replacement: the product, the curriculum model, the AI layer, and the integration with the existing membership. It runs at successpath.porchlyte.com, embedded in the member site."
        client="PorchLyte"
        industry="Real Estate Marketing / Membership & Courses"
        timeline="February – September 2026"
      />

      <CaseStudySplitContent
        eyebrow="• Diagnostic"
        heading="The first “No” sets the focus"
        body="Each step in the course has one yes-or-no question about the agent's business, asked in order. The first “No” becomes the agent's current focus, and the app builds that step's tasks. Steps they've already finished are skipped."
        body2="From the roadmap, members can rerun the diagnostic for a single module. Answering “Yes” to everything in a module marks it complete, so experienced agents don't sit through work they've already done."
        images={["/projects/porchlyte-success-path/diagnostic.webp"]}
        imageAlt="Success Path diagnostic asking whether the agent has a clear unique selling proposition, with Yes and No buttons"
        imagePosition="right"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Step Workspace"
        heading="Tasks on the left, the coach on the right"
        body="The course is 17 steps across four modules (Grow Your Base, Grow Your Audience, Grow Your List, and Grow Your Business) with 74 tasks. Each task card has instructions, examples, and a checklist."
        body2="Progress saves on every checkbox and the session picks up where the member left off. A step is complete when every required task is checked, so progress means work done, not videos watched."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudySplitContent
        eyebrow="• AI Coach"
        heading="Help scoped to the task in front of you"
        body="“Get help” pins a task to the chat. The model gets that task's instructions and examples along with the member's question, and answers with advice plus copy-ready drafts the member can paste straight into a bio, caption, or email."
        body2="Every response is structured JSON that the server checks for shape and allowed content types before anything renders. An invalid response is retried once before the member sees a fallback message. The model gets the step's real task IDs to work from, because the curriculum owns them, not the model."
        images={["/projects/porchlyte-success-path/ai-help.webp"]}
        imageAlt="AI coach answering a question about the unique selling proposition task with a draft statement"
        imagePosition="left"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Curriculum Model"
        heading="The course is fixed; the AI works inside it"
        body="I converted each lesson into a structured step spec: outcome, diagnostic question, tasks, examples, and completion rules. The AI doesn't generate the course. It expands instructions and answers questions within the step the member is on."
        body2="That keeps the app fast, since the roadmap and tasks load without waiting on a model. It also keeps every member on the same approved curriculum, keeps prompts small and cheap, and lets PorchLyte edit a lesson without breaking anyone's progress."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Roadmap"
        heading="The whole course, with progress, on one page"
        body="The curriculum map shows every module and step with its progress, time estimate, and task count. Members can resume their current step, jump to another, or restart a module's diagnostic."
      />

      <CaseStudyDeviceShowcase
        type="desktop"
        desktopImage="/projects/porchlyte-success-path/roadmap-full.webp"
        desktopAlt="Success Path curriculum roadmap with four modules and per-step progress"
        scrollable
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Membership Integration"
        heading="Inside the WordPress membership, with no second login"
        body="WordPress stays the source of identity. I wrote a WordPress plugin that embeds the app with shortcodes and signs the member in through an HMAC-signed handshake, exchanged for an app session. PorchLyte's existing access rules in WP Fusion still decide who gets in."
        body2="Supabase stores members (mapped from their WordPress IDs), sessions, chat history, and progress. Those tables are server-only, with row-level security on and the public API roles revoked."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Shared AI Backbone"
        heading="One sign-in and profile for every PorchLyte AI tool"
        body="The app became the backbone for PorchLyte's other AI features. Members fill in an Agent Profile once (their market, niche, and brokerage) in a form that autosaves as they type. PorchLyte's member AI tools sign in through a shared script from this app and prefill from that profile."
        body2="Every generation is saved, so members can browse, copy, or delete past results. A caption rewriter on the member site's post library rewrites captions in each agent's own details, with a daily cap per member to keep AI costs predictable."
      />

      <CaseStudyDeliverables
        description="A guided course and the AI and membership infrastructure underneath it."
        categories={[
          {
            category: "Product",
            items: [
              "Diagnostic onboarding and step routing",
              "Split task workspace and AI chat",
              "Curriculum roadmap with progress",
              "Agent Profile and saved results",
            ],
          },
          {
            category: "Curriculum Engine",
            items: [
              "17 step specs, 74 tasks, 4 modules",
              "Versioned, stable step and task IDs",
              "Tasks-only completion rules",
              "Per-module diagnostic reruns",
            ],
          },
          {
            category: "AI",
            items: [
              "OpenAI structured render plans",
              "Server-side validation and retry",
              "Task-scoped help with templates",
              "Caption rewriting with daily caps",
            ],
          },
          {
            category: "Integration",
            items: [
              "Next.js on Vercel, Supabase Postgres",
              "WordPress plugin and shortcodes",
              "HMAC-signed single sign-on",
              "Shared embed script for member tools",
            ],
          },
        ]}
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• More for PorchLyte"
        heading="Claude plugins, AI tools, and a new members site"
        body="I also built PorchLyte's Claude plugins: an AI Agent Foundation that learns each agent's voice, brand, and local market, a nine-member AI Agent Team that reads from it, and Real Estate Trifecta for buyer consultations, listing presentations, and closings."
        body2="I'm now building PorchLyte a new members site to bring its courses, community, and AI tools under one login."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• For your team"
        heading="Putting AI into a product without letting it run the product"
        body="The AI here makes the course more useful without making it unpredictable. The content, the progress model, and the rules stay owned and stable, and the model works inside them."
        body2="It's also a build inside a system I didn't own: a WordPress membership with its own access rules, extended rather than replaced. That's how most product work at an established company goes."
      />

      <CallToAction href="/hire" />
    </>
  );
}
