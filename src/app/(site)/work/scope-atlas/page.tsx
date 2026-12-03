import type { Metadata } from "next";
import ProjectHero from "@/components/sections/ProjectHero";
import CaseStudyIntro from "@/components/sections/CaseStudyIntro";
import CaseStudySplitContent from "@/components/sections/CaseStudySplitContent";
import CaseStudyImageGrid from "@/components/sections/CaseStudyImageGrid";
import CaseStudyDeviceShowcase from "@/components/sections/CaseStudyDeviceShowcase";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "Scope Atlas - made by tie.",
  description:
    "Scope Atlas (formerly Scope Architect) plans and runs AI coding agents. I designed and built all of it: brand, marketing site, product, hosted MCP server, multi-provider AI, and the cloud sandboxes where agents build and open pull requests.",
};

export default function ScopeAtlasCaseStudy() {
  return (
    <>
      <ProjectHero
        title="Planning and cloud runs for AI coding agents."
        tags={[
          "Brand Identity",
          "Website",
          "Product Design",
          "Full-Stack Development",
          "Cloud + AI Infrastructure",
        ]}
        image="/projects/scope-atlas/command-center.png"
        imagePosition="center top"
      />

      <CaseStudyIntro
        headline="I designed and built all of it: the brand, the website, the app, and the cloud infrastructure underneath."
        description="Scope Atlas plans and coordinates AI coding agents. It turns an idea or an existing GitHub repo into modules, tasks, and acceptance criteria. Claude Code, Cursor, Codex, and other agents read and update that plan over a hosted MCP server, and cloud runs build tasks in isolated sandboxes and open pull requests. It was called Scope Architect until November 2026."
        description2="It's my own product. I own the brand, the marketing site, the product design, and the full stack: Next.js and Supabase, multi-provider AI, the MCP server, Stripe billing, and the sandbox infrastructure that runs agents in the cloud."
        client="Scope Atlas (founder)"
        industry="Developer Tools / AI Coding Agents"
        timeline="2026 – present · live at scopeatlas.app"
      />

      <CaseStudyImageGrid
        columns={2}
        images={[
          {
            src: "/projects/scope-atlas/scope-output.png",
            alt: "Scope Atlas scope output showing modules, features, and atomic tasks",
            span: "wide",
            aspectRatio: "16/8",
            display: "screenshot",
          },
        ]}
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Problem"
        heading="AI coding agents lose context, drift quietly, and work out of sight"
        body="A chat session forgets the project the moment it ends, so you re-explain everything in every new tab. Agents make decisions where you can't see them, and you find the bad ones after the merge."
        body2="Writing code faster isn't the hard part anymore. The hard part is keeping one structured plan, shared context, and live progress in a single place that both you and your agents work from."
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Brand & Website"
        heading="A new name, a new mark, and a site written for skeptical developers"
        body="In November 2026 I renamed the product Scope Atlas, designed a new four-petal mark, and rebuilt the marketing site in a lighter look. The old domain and every legacy URL redirect permanently, so nothing that linked to Scope Architect broke."
        body2="Developers distrust AI marketing, so the site shows real product screens instead of illustrations, compares Scope Atlas directly with Conductor, Kiro, Spec Kit, and Task Master, and publishes docs, a changelog, and an llms.txt so AI search tools describe the product accurately."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudyDeviceShowcase
        type="desktop"
        desktopImage="/projects/scope-atlas/marketing-full-page.webp"
        desktopAlt="Scope Atlas marketing site, full page"
        scrollable
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Scope Engine"
        heading="From an idea or a repo to a plan agents can execute"
        body="Describe the idea, or import a GitHub repo so the plan is grounded in the real codebase. The Scope Engine breaks the work into modules, features, and tasks, each with acceptance criteria and dependencies, before any agent writes code."
        body2="Architect Chat reads the connected codebase while you talk, cites the files it used, and proposes scope changes as diffs you preview and apply. It can also queue tasks and launch cloud runs, always as a plan you approve first."
      />

      <CaseStudyImageGrid
        columns={2}
        images={[
          {
            src: "/projects/scope-atlas/what-are-you-scoping.png",
            alt: "Scope Atlas idea input: dump notes or shape the idea through guided discovery",
            display: "screenshot",
          },
          {
            src: "/projects/scope-atlas/configure-and-finalize.png",
            alt: "Configure and finalize the pre-scope before task generation",
            display: "screenshot",
          },
          {
            src: "/projects/scope-atlas/scope-task.png",
            alt: "Task detail with acceptance criteria and sizing",
            display: "screenshot",
          },
          {
            src: "/projects/scope-atlas/track-modules.png",
            alt: "Progress tracked across modules, features, and tasks",
            display: "screenshot",
          },
        ]}
      />

      <CaseStudySplitContent
        eyebrow="• Agents"
        heading="Every agent works from the same plan"
        body="A hosted MCP server, connected over OAuth or one pasted line, works with Claude Code, Cursor, VS Code, Windsurf, Codex, and Gemini CLI. Agents pull the next ready task, write status and comments back, and stop to ask a question on the task when they're blocked."
        body2="The board updates as agents work, so whoever runs the project sees every task, blocker, and open question in one place instead of across a row of terminal tabs."
        bgColor="var(--bg-secondary)"
        images={["/projects/scope-atlas/workspace-diagram.webp"]}
        imageAlt="Diagram: ideas, code, docs, and rules feed one Scope Atlas workspace, which hands tasks to agents on your computer or in the cloud"
        imagePosition="right"
      />

      <CaseStudySplitContent
        eyebrow="• Cloud Infrastructure"
        heading="Agents that build in a cloud sandbox and open a pull request"
        body="Queue a task and Claude Code, Codex, or Grok builds it in an isolated sandbox, on the customer's own AI subscription, then opens a PR. Runs go in parallel, each in its own working copy, with a live preview of the running app and a one-click fix when two runs touch the same lines."
        body2="Budgets cap a queue by tasks, dollars, or minutes. An optional gate pauses after every task for approval, and a failed run pauses the queue instead of burning the rest of the budget. The first version ran on Google Cloud VMs I provisioned from golden images behind IAP and Secret Manager, with a self-hosted preview proxy. In November I moved runs onto managed Vercel sandboxes."
        images={["/projects/scope-atlas/cloud-run.png"]}
        imageAlt="Cloud run dispatching a task to Claude Code and opening a pull request"
        imagePosition="left"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• AI & Platform"
        heading="Multi-provider AI, metered and in the user's control"
        body="Planning and chat run on the Vercel AI SDK across Anthropic, OpenAI, Google, xAI, and DeepSeek, with bring-your-own-key support and token and cost tracking on every operation. Rules, memory, and docs carry across sessions and agents."
        body2="Underneath: Next.js, Supabase Postgres with row-level security, Stripe subscriptions with pooled team usage, Upstash rate limiting, Resend email, and PostHog product analytics."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Where it stands"
        heading="Live, priced, and shipping every few weeks"
        body="Scope Atlas is live at scopeatlas.app with Free, Builder ($40 a month), and Team ($50 per person a month) plans, public docs, and a changelog with a new release every few weeks since May 2026."
        body2="It's the clearest example of what I can ship on my own: a brand, a website, a product, and the cloud and AI systems that make it work."
      />

      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• For your team"
        heading="What this shows in a product org"
        body="I can own a technical product end to end: the product decisions, the UX, the data model, the infrastructure, and how the AI behaves. On a team, that means fewer handoffs and someone who can work through tradeoffs with engineers in their terms."
        body2="Ask me to walk you through Scope Atlas on a live project. That's the best interview I can offer."
        bgColor="var(--bg-secondary)"
      />

      <CaseStudyImageGrid
        columns={2}
        images={[
          {
            src: "/projects/scope-atlas/scope-atlas-logo.svg",
            alt: "Scope Atlas logo",
            aspectRatio: "16/9",
            display: "logo",
            bg: "#0a0a0a",
          },
          {
            src: "/projects/scope-atlas/pricing.webp",
            alt: "Scope Atlas pricing page with Free, Builder, and Team plans",
            display: "screenshot",
          },
        ]}
      />

      <CallToAction href="/hire" />
    </>
  );
}
