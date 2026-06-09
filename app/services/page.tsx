import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore NexGen Resilience Consulting's full range of services including feasibility studies, MERL, capacity development, and climate adaptation consultancy.",
};

export default function ServicesPage() {
  return <ServicesClient />;
}
