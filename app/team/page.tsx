import type { Metadata } from "next";
import TeamClient from "./TeamClient";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the NexGen Resilience Consulting team — experienced professionals combining local expertise with global best practices.",
};

export default function TeamPage() {
  return <TeamClient />;
}
