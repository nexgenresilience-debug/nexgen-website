import type { Metadata } from "next";
import PartnersClient from "./PartnersClient";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "NexGen Resilience Consulting partners with CARE, FCA, CRS, DRC, Alight, and key Somali government ministries to deliver development programmes.",
};

export default function PartnersPage() {
  return <PartnersClient />;
}
