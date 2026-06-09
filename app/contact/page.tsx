import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with NexGen Resilience Consulting. Send an inquiry about our services, projects, or partnership opportunities.",
};

export default function ContactPage() {
  return <ContactClient />;
}
