import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "NexGen Resilience Consulting",
    template: "%s | NexGen Resilience Consulting",
  },
  description:
    "Expert consultancy services across governance, economic resilience, and sustainable development in Somalia and East Africa.",
  keywords: [
    "consultancy",
    "Somalia",
    "East Africa",
    "resilience",
    "development",
    "MERL",
    "feasibility",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
