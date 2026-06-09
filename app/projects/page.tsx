import type { Metadata } from "next";
import ProjectsClient from "./ProjectsClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse NexGen Resilience Consulting's project portfolio across Kenya and Somalia — infrastructure, water, youth employment, M&E, climate, and agriculture.",
};

export default function ProjectsPage() {
  return <ProjectsClient />;
}
