import type { Metadata } from "next";
import ProjectsGrid from "@/components/sections/ProjectsGrid";
import ClientRoster from "@/components/sections/ClientRoster";

export const metadata: Metadata = {
  title: "Work & Projects",
  description: "Selected work: custom commerce and course platforms, AI products, SaaS, brands, and websites, with the design and the code behind each one.",
};

export default function Work() {
  return (
    <>
      <ClientRoster />
      <ProjectsGrid />
    </>
  );
}
