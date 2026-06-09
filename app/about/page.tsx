import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NexGen Resilience Consulting — our story, vision, mission, and the team driving change across Somalia and East Africa.",
};

export default function AboutPage() {
  return <AboutClient />;
}
