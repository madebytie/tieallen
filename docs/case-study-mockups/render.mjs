// Renders the case-study mockups (HTML + CSS in this folder) to WebP in /public.
//   node docs/case-study-mockups/render.mjs            # every mockup
//   node docs/case-study-mockups/render.mjs tickets    # only mockups whose html matches
// Screenshots each page's .shot element at 2x. Needs playwright, which isn't a
// repo dependency (same setup as docs/Hire/generate-resume-pdf.mjs), and
// sharp, which comes with Next.
import { chromium } from "playwright";
import sharp from "sharp";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");

const jobs = [
  // Subtle Energy, chapter 06 (Support). Sample data only.
  { html: "subtle-energy/support-chat.html", out: "public/projects/subtle-energy/support-chat.webp" },
  { html: "subtle-energy/support-escalation.html", out: "public/projects/subtle-energy/support-escalation.webp" },
  { html: "subtle-energy/support-tickets.html", out: "public/projects/subtle-energy/support-tickets.webp" },
];

const only = process.argv[2];
const selected = only ? jobs.filter((job) => job.html.includes(only)) : jobs;
if (selected.length === 0) throw new Error(`No mockup matches "${only}"`);

const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const page = await browser.newPage({ viewport: { width: 1400, height: 1400 }, deviceScaleFactor: 2 });

for (const job of selected) {
  await page.goto(`file://${path.join(here, job.html)}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.locator(".shot").screenshot();
  const info = await sharp(png).webp({ quality: 90 }).toFile(path.join(root, job.out));
  console.log(`${job.html} -> ${job.out} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
}

await browser.close();
