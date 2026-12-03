// Renders the resume variants to PDFs (plus PNG proofs for visual review).
// Re-run after editing resume.html, resume-leadership.html, resume-technical.html,
// or resume.css (and the designed copies of the technical variant:
// resume-technical-designed.html / resume-designed.css,
// resume-technical-minimal.html / resume-minimal.css):
//   node docs/Hire/generate-resume-pdf.mjs            # every variant
//   node docs/Hire/generate-resume-pdf.mjs designed   # only variants whose html matches
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");

const jobs = [
  {
    // Founder / AI-native — the primary; /hire links to this filename.
    html: "resume.html",
    pdf: path.join(root, "public/tie-love-resume.pdf"),
    png: path.join(here, "resume-proof.png"),
  },
  {
    // Product-leadership variant for Principal/Lead at established orgs.
    html: "resume-leadership.html",
    pdf: path.join(root, "public/tie-love-resume-product-leadership.pdf"),
    png: path.join(here, "resume-leadership-proof.png"),
  },
  {
    // Technical-lead variant for Technical Product Lead / full-stack product roles.
    html: "resume-technical.html",
    pdf: path.join(root, "public/tie-love-resume-technical.pdf"),
    png: path.join(here, "resume-technical-proof.png"),
  },
  {
    // Designed version of the technical variant: same copy, laid out for people
    // rather than ATS parsers (two fixed sheets with a tinted sidebar).
    html: "resume-technical-designed.html",
    pdf: path.join(root, "public/tie-love-resume-technical-designed.pdf"),
    png: path.join(here, "resume-technical-designed-proof.png"),
  },
  {
    // Minimal version of the technical variant: same copy in one stacked column
    // with open spacing, flowing across two pages (@page margins in the CSS).
    html: "resume-technical-minimal.html",
    pdf: path.join(root, "public/tie-love-resume-technical-minimal.pdf"),
    png: path.join(here, "resume-technical-minimal-proof.png"),
  },
];

const only = process.argv[2];
const selected = only ? jobs.filter((job) => job.html.includes(only)) : jobs;
if (selected.length === 0) throw new Error(`No resume variant matches "${only}"`);

const browser = await chromium.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});

for (const job of selected) {
  const page = await browser.newPage({ viewport: { width: 816, height: 1056 } });
  await page.goto(`file://${path.join(here, job.html)}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: job.pdf,
    width: "8.5in",
    height: "11in",
    printBackground: true,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
  });
  await page.screenshot({ path: job.png, fullPage: true });
  await page.close();
  console.log(`Built ${job.html} -> ${path.relative(root, job.pdf)}`);
}

await browser.close();
