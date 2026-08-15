import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ProjectsSection } from "@/components/home/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero title="Projects" />
      <ProjectsSection showAll />
    </>
  );
}
