import type { Metadata } from "next";
import ProjectHero from "@/components/sections/ProjectHero";
import CaseStudyIntro from "@/components/sections/CaseStudyIntro";
import CaseStudySplitContent from "@/components/sections/CaseStudySplitContent";
import CaseStudyDeviceShowcase from "@/components/sections/CaseStudyDeviceShowcase";
import CaseStudyDeliverables from "@/components/sections/CaseStudyDeliverables";
import CaseStudyChapter from "@/components/sections/CaseStudyChapter";
import CaseStudyFeature from "@/components/sections/CaseStudyFeature";
import CaseStudyStatsCard from "@/components/sections/CaseStudyStatsCard";
import CaseStudyVideoSection from "@/components/sections/CaseStudyVideoSection";
import CaseStudyArchitecture from "@/components/sections/CaseStudyArchitecture";
import CaseStudySequence from "@/components/sections/CaseStudySequence";
import CaseStudyFlow from "@/components/sections/CaseStudyFlow";
import CaseStudyCode from "@/components/sections/CaseStudyCode";
import CallToAction from "@/components/sections/CallToAction";

export const metadata: Metadata = {
  title: "PorchLyte Success Path - made by tie.",
  description:
    "PorchLyte's Social Media Success Path turns a real estate marketing course into a guided path with an AI coach on every task. I designed and built the product, the AI layer, the Postgres backend, and the WordPress single sign-on that PorchLyte's other AI tools now share.",
};

// Screenshots come from the real app running locally, with every API call
// answered in the browser by sample data (a fictional member, Maya Collins,
// and a sample AI reply). No PorchLyte member data is shown. The diagrams
// follow the app's code in the sociamediasuccesspath repo.

const DIR = "/projects/porchlyte-success-path";
// Streams from Mux (see src/data/mux-videos.ts); not stored in /public.
const VIDEO = `${DIR}/success-path.mov`;

const RENDER_PLAN = `{
  "messages": [
    { "id": "msg_1", "role": "assistant",
      "content": "First, let's capture where you're starting." }
  ],
  "artifacts": [
    { "id": "hero", "kind": "step_hero",
      "stepTitle": "But First, Let's Compare",
      "headline": "Document your baseline before you change anything",
      "badge": "BASELINE" },
    { "id": "t1", "kind": "task_card",
      "taskId": "m1.s01.t01",
      "title": "Access Insights in Meta Business Suite",
      "instructions": "On desktop, open Meta Business Suite and go to Insights…",
      "required": true },
    { "id": "t2", "kind": "task_card",
      "taskId": "m1.s01.t02",
      "title": "Capture Baseline Screenshots of Reach",
      "instructions": "…", "required": true },
    …
    { "id": "next", "kind": "next_actions",
      "actions": [{ "id": "a1", "label": "I need help", "value": "need_help" }] }
  ]
}`;

export default function PorchLyteSuccessPathCaseStudy() {
  return (
    <>
      <ProjectHero
        title="A real estate marketing course with an AI coach on every task."
        tags={["Product Design", "Full-Stack Development", "AI Systems", "WordPress Integration"]}
        image={`${DIR}/workspace.webp`}
        video={VIDEO}
        videoSpeed={1}
        videoLoop={[10, 40]}
        imagePosition="center top"
      />

      <CaseStudyIntro
        headline="I turned PorchLyte's social media course into a guided path: a short diagnostic finds where each agent should start, and an AI coach helps them finish each task."
        description="PorchLyte teaches real estate agents to market themselves on social media and turn that attention into clients. Its Social Media Success Path course was a set of lesson pages in the member hub, and members decided for themselves where to start and what to do next."
        description2="I designed and built the replacement end to end: the product, the curriculum model, the AI layer, the Postgres backend, and the integration with the existing WordPress membership. It runs at successpath.porchlyte.com, embedded in the member site."
        client="PorchLyte"
        industry="Real Estate Marketing / Membership & Courses"
        timeline="February – September 2026"
      />

      <CaseStudyStatsCard
        title="Under the hood"
        stats={[
          { value: "17", label: "Step specs", detail: "Four modules and 74 tasks, with stable IDs" },
          { value: "10", label: "API routes", detail: "Sign-in, session, progress, messages, AI, profile, history, captions" },
          { value: "5", label: "Postgres tables", detail: "Server-only, with row-level security on" },
          { value: "5", label: "Artifact types", detail: "The only things the interface will render from a model" },
          { value: "0", label: "Passwords stored", detail: "WordPress vouches for every member with a signed token" },
          { value: "30", label: "Daily rewrites per member", detail: "A cap that keeps caption AI costs predictable" },
        ]}
      />

      <CaseStudyVideoSection src={VIDEO} aspectRatio="1024/669" playWhenVisible />

      {/* 01 — Product */}
      <CaseStudyChapter
        number="01"
        eyebrow="The product"
        heading="A course that tells each agent what to do next"
        intro="The course is 17 steps across four modules: Grow Your Base, Grow Your Audience, Grow Your List, and Grow Your Business. Instead of a list of lessons, members get one step at a time, picked for where their business actually is."
      />
      <CaseStudyFeature
        eyebrow="Diagnostic"
        heading="The first “No” sets the focus"
        body="Each step has one yes-or-no question about the agent's business, asked in order. The first “No” becomes the agent's current focus. Steps they've already done are skipped, and answering “Yes” to everything in a module marks it complete."
        body2="This part has no AI in it on purpose. Picking the step is a rule, so it's instant, free, and the same every time."
        media={{
          src: `${DIR}/diagnostic.webp`,
          alt: "Success Path diagnostic asking whether the agent has a clear unique selling proposition, with Yes and No buttons",
          frame: "browser",
        }}
      />
      <CaseStudyFeature
        eyebrow="Workspace and coach"
        heading="Tasks on the left, a coach scoped to the task on the right"
        body="Each task card has instructions, examples, and a checklist, and progress saves on every checkbox. A step is complete when every required task is checked, so progress means work done, not videos watched."
        body2="“Get help” pins a task to the chat. The coach gets that task's instructions and examples with the member's question, and answers with advice plus copy-ready drafts for a bio, caption, or email."
        mediaPosition="left"
        media={{
          src: `${DIR}/ai-help.webp`,
          alt: "AI coach answering a question about the unique selling proposition task with a draft statement",
          frame: "browser",
        }}
      />
      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• Roadmap"
        heading="The whole course, with progress, on one page"
        body="The curriculum map shows every module and step with its progress, time estimate, and task count. It comes straight from the curriculum files, so it loads without waiting on a model. Members can resume their current step, jump to another, or rerun a module's diagnostic."
      />
      <CaseStudyDeviceShowcase
        type="desktop"
        desktopImage={`${DIR}/roadmap-full.webp`}
        desktopAlt="Success Path curriculum roadmap with four modules and per-step progress"
        scrollable
      />

      {/* 02 — Architecture */}
      <CaseStudyChapter
        number="02"
        eyebrow="Architecture"
        heading="How it's wired together"
        intro="Three systems meet here: PorchLyte's WordPress membership, which owns identity and access; the Success Path app, which owns the course and the AI; and Postgres, which owns each member's progress."
      />
      <CaseStudyArchitecture
        label="Success Path architecture: the WordPress membership, the Next.js app, OpenAI, and Postgres"
        lanes={[
          {
            title: "WordPress membership",
            subtitle: "members.porchlyte.com",
            nodes: [
              { title: "WP Fusion access rules", detail: "Decide who can open the pages the app lives on" },
              { title: "Membership AI plugin", detail: "Shortcodes embed the app and sign a 5-minute sign-in envelope with HMAC-SHA256", tag: "PHP" },
              { title: "Post library", detail: "A caption-rewrite button on every post" },
            ],
          },
          {
            title: "Success Path app",
            subtitle: "Next.js on Vercel",
            primary: true,
            nodes: [
              { title: "Member interface", detail: "Diagnostic, roadmap, task workspace, and coach chat, embedded in an iframe", tag: "React" },
              { title: "Curriculum", detail: "17 step specs shipped with the app: tasks, examples, and completion rules", tag: "JSON" },
              { title: "API routes", detail: "Sign-in exchange, session, progress, messages, AI, profile, history, captions", tag: "10 routes" },
              { title: "Render-plan validator", detail: "Checks every model response for shape and allowed artifact types, and retries once with the errors" },
              { title: "Embed script", detail: "Shares the same sign-in and Agent Profile with PorchLyte's other AI tools", tag: "JS" },
            ],
          },
          {
            title: "Services",
            nodes: [
              { title: "OpenAI", detail: "Step plans and coaching replies in JSON mode, and caption rewrites" },
              { title: "Supabase Postgres", detail: "Members, sessions, messages, profiles, and saved results. Reached only with the server key; public API roles revoked" },
            ],
          },
        ]}
        links={[
          [
            { label: "Signed sign-in envelope, by postMessage", dir: "right" },
            { label: "Embed by shortcode", dir: "right" },
            { label: "Caption rewrite, signed server to server", dir: "right" },
          ],
          [
            { label: "Prompt with the step's allowed task IDs", dir: "right" },
            { label: "Render plan JSON", dir: "left" },
            { label: "Sessions, progress, messages", dir: "both" },
          ],
        ]}
        caption="The AI route never touches the database, and the database is never reachable from the browser. Each piece has one job, which keeps the security boundaries simple."
      />
      <CaseStudyFeature
        stacked
        eyebrow="Design decisions"
        heading="Why it's built this way"
        body="Most of the architecture comes down to deciding what the AI should not own. The course, the progress model, and identity all stay in systems with clear rules, and the model works inside them."
        points={[
          "WordPress stays the source of identity. The app never stores a password; it trusts a signed envelope from the membership and keeps its own session.",
          "The curriculum lives in code, not in the model. Step and task IDs are fixed, so PorchLyte can edit a lesson without breaking anyone's progress.",
          "The model returns data, not markup. The interface only draws five known artifact types, so a bad response can't break the page.",
          "Postgres is server-only. Every table has row-level security on and the public API roles revoked, so the only way in is through the app's own routes.",
        ]}
      />

      {/* 03 — Task fulfillment */}
      <CaseStudyChapter
        number="03"
        eyebrow="Task fulfillment"
        heading="How a step's workspace gets filled in"
        intro="The course map loads instantly. A step's workspace is written when the member opens it: the model expands each task into detailed, real-estate-specific instructions, and the app lays them over the member's saved progress. Here's the round trip."
      />
      <CaseStudySequence
        label="Sequence: loading a session, picking a step, building the step plan with OpenAI, saving progress, and asking for help"
        participants={[
          { name: "Member's browser", sub: "Embedded app" },
          { name: "App server", sub: "Next.js API routes" },
          { name: "OpenAI", sub: "JSON mode" },
          { name: "Postgres", sub: "Supabase" },
        ]}
        rows={[
          { phase: "Load" },
          { from: 0, to: 1, label: "GET /api/session/ensure", detail: "Signed, httpOnly session cookie" },
          { from: 1, to: 3, label: "Active session and last 20 messages" },
          { from: 1, to: 0, label: "Saved step, checked items, chat history", reply: true },
          { phase: "Pick a step" },
          { from: 0, to: 0, label: "Diagnostic: the first “No” picks the step", detail: "No model call" },
          { from: 0, to: 1, label: "PATCH /api/session", detail: "Active step and answers" },
          { from: 1, to: 3, label: "Saved to the member's session" },
          { phase: "Fill the workspace" },
          { from: 0, to: 0, label: "Load the step spec", detail: "From the bundled curriculum" },
          { from: 0, to: 1, label: "POST /api/llm · build_step_plan", detail: "Step spec and progress" },
          { from: 1, to: 2, label: "Prompt with the step's allowed task IDs" },
          { from: 2, to: 1, label: "Render plan JSON", reply: true },
          { from: 1, to: 1, label: "Validate shape and artifact types", detail: "Invalid? Retry once with the errors" },
          { from: 1, to: 0, label: "Step hero, one task card per task, next actions", reply: true },
          { from: 0, to: 0, label: "Merge with saved checkmarks and render" },
          { phase: "Work and ask for help" },
          { from: 0, to: 1, label: "PATCH /api/progress", detail: "On every checkbox" },
          { from: 1, to: 3, label: "Completed task IDs saved" },
          { from: 0, to: 1, label: "POST /api/messages", detail: "The question, tagged by step and task" },
          { from: 1, to: 3, label: "Saved to the conversation" },
          { from: 0, to: 1, label: "POST /api/llm · need_help", detail: "Narrowed to the pinned task" },
          { from: 1, to: 2, label: "Task instructions, examples, and the question" },
          { from: 2, to: 1, label: "Render plan JSON", reply: true },
          { from: 1, to: 0, label: "Advice and copy-ready templates", reply: true },
          { from: 0, to: 1, label: "POST /api/messages", detail: "The reply" },
          { from: 1, to: 3, label: "Saved to the conversation" },
        ]}
        caption="Every save is tagged to the member, step, and task, so a session picks up exactly where it left off."
      />
      <CaseStudyFeature
        eyebrow="Render plans"
        heading="The model fills in a form the interface already knows"
        body="Every model response is a render plan: a list of typed artifacts such as a step hero, task cards, templates, and next actions. The prompt carries the step's real task IDs and asks for exactly one task card per curriculum task, in order. The interface matches each card back to its task, so saved checkmarks land in the right place."
        body2="The server parses the JSON, checks its shape, and rejects any artifact type outside the five it knows. A plan that fails validation goes back to the model once with the list of errors."
        aside={
          <CaseStudyCode
            filename="render-plan.json"
            code={RENDER_PLAN}
            caption="A trimmed render plan for the first step."
          />
        }
      />

      {/* 04 — Identity and data */}
      <CaseStudyChapter
        number="04"
        eyebrow="Identity and data"
        heading="Signed in through WordPress, stored in Postgres"
        intro="Members never create a second account. The membership vouches for them with a signed envelope, the app turns that into its own session, and everything it reads or writes is scoped to that member."
      />
      <CaseStudyFlow
        label="Single sign-on from the WordPress membership to the Success Path app"
        steps={[
          { title: "Member opens a page", detail: "WP Fusion has already decided they can see it" },
          { title: "Plugin signs an envelope", detail: "Member ID, name, and a 5-minute expiry, signed with HMAC-SHA256" },
          { title: "Handed to the iframe", detail: "Posted only to the app's origin, once the app says it's ready" },
          { title: "App verifies it", detail: "Origin allowlist, timing-safe signature check, expiry and membership checks" },
          { title: "Session cookie set", detail: "Signed, httpOnly, 7 days, so reloads skip the handshake" },
          { title: "Scoped to the member", detail: "Everything the app reads or writes is limited to the signed-in member" },
        ]}
        caption="Caption rewrites, which WordPress sends server to server, carry the same signature, so every way in passes the same check."
      />
      <CaseStudyFeature
        stacked
        eyebrow="Data model"
        heading="Five tables, all server-only"
        body="Members are mapped from their WordPress IDs, and everything else hangs off that one record. The tables are reachable only with the server key: row-level security is on, and the public API roles are revoked."
        points={[
          "app_users: one row per WordPress member, keyed by their WordPress ID.",
          "success_path_sessions: active step and task, completed task IDs, and diagnostic answers. A partial unique index allows one active session per member.",
          "success_path_messages: the coach conversation, tagged by step and task, indexed for fast “last 20 messages” loads.",
          "agent_profiles: common fields as columns for fast lookups, the rest in JSON so the profile can grow without migrations.",
          "tool_outputs: every AI result a member saves, with a one-line summary written at save time so history lists stay fast.",
        ]}
      />

      {/* 05 — Shared AI backbone */}
      <CaseStudyChapter
        number="05"
        eyebrow="Profile and history"
        heading="A profile and a history that follow the member"
        intro="The app also keeps each member's Agent Profile and every AI result they save, so the AI always works from the agent's own details and nothing they generate gets lost."
      />
      <CaseStudyFeature
        eyebrow="Agent Profile"
        heading="Fill in your details once"
        body="The Agent Profile covers each member's market, niche, brokerage, voice, and links, in a form that autosaves as they type. The AI reads it, so the output sounds like the agent and their market."
        body2="The same profile prefills PorchLyte's other AI tools through the embed script, so members don't retype the same details everywhere."
        media={{
          src: `${DIR}/agent-profile.webp`,
          alt: "Agent Profile form with sections for the agent, their market, positioning, voice, and links",
          frame: "browser",
        }}
      />
      <CaseStudyFeature
        eyebrow="Saved results"
        heading="Every saved result in one place"
        body="Every result a member saves lands in one history, with a one-line summary so the list stays quick to scan. Members can browse, copy, or delete anything they've generated."
        body2="A caption rewriter on the member site's post library rewrites any post's caption with the agent's own details. It's capped at 30 rewrites per member per day by default, counted from the same history table, to keep AI costs predictable."
        mediaPosition="left"
        media={{
          src: `${DIR}/saved-results.webp`,
          alt: "Saved results for one tool, each with a one-line summary, date, and delete button",
          frame: "browser",
        }}
      />

      <CaseStudyDeliverables
        description="A guided course, and the AI, data, and identity infrastructure underneath it."
        categories={[
          {
            category: "Product",
            items: [
              "Diagnostic onboarding and step routing",
              "Split task workspace and AI coach",
              "Curriculum roadmap with progress",
              "Agent Profile and saved results",
            ],
          },
          {
            category: "AI",
            items: [
              "Render plans with five artifact types",
              "Server-side validation and repair retry",
              "Task-scoped help with templates",
              "Caption rewriting with daily caps",
            ],
          },
          {
            category: "Backend",
            items: [
              "Next.js API routes on Vercel",
              "Supabase Postgres, server-only access",
              "Sessions, progress, and chat history",
              "Saved results with summaries",
            ],
          },
          {
            category: "Integration",
            items: [
              "WordPress plugin and shortcodes",
              "HMAC-signed single sign-on",
              "Embed script with profile prefill",
              "Server-to-server caption rewrites",
            ],
          },
        ]}
      />


      <CaseStudySplitContent
        layout="text-split"
        eyebrow="• For your team"
        heading="Putting AI into a product without letting it run the product"
        body="The AI here makes the course more useful without making it unpredictable. The content, the progress model, and identity stay owned and stable, and the model works inside them, returning data the app checks before anything renders."
        body2="It was also built inside a system I didn't own: a WordPress membership with its own access rules, which I extended instead of replacing. Most product work at an established company looks like that."
      />

      <CallToAction href="/hire" />
    </>
  );
}
