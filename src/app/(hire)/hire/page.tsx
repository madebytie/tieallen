import type { Metadata } from "next";
import HirePage from "@/components/sections/HirePage";

const title = "Tie Love · Lead Product Designer · Full-Stack Builder · AI Products";
const description =
  "Lead Product Designer and full-stack builder: product design, front end, back end, cloud infrastructure, and AI features. Four founder platforms shipped solo, plus the custom commerce and course platform I lead for Subtle Energy.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/hire",
  },
  openGraph: {
    title,
    description,
    url: "/hire",
    type: "profile",
    images: [
      {
        url: "/assets/tie-sitting-infront-logo.png",
        width: 1200,
        height: 630,
        alt: "Tie Love, Lead Product Designer and full-stack builder",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/assets/tie-sitting-infront-logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Hire() {
  return (
    <main>
      <HirePage />
    </main>
  );
}
