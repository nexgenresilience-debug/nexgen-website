import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import { services, projects, partners } from "@/lib/data";

export const metadata: Metadata = {
  title: "NexGen Resilience Consulting — Somalia & East Africa",
  description:
    "Expert consultancy services across governance, economic resilience, and sustainable development in Somalia and East Africa.",
};

export default function HomePage() {
  const featuredServices = services.slice(0, 8);
  const featuredProjects = projects.slice(0, 3);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <HeroSection />

      {/* ── STATS BAR ────────────────────────────────────────── */}
      <StatsBar />

      {/* ── SERVICES OVERVIEW ────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#A8C800" }}
            >
              What We Do
            </span>
            <h2
              className="mt-2 text-3xl sm:text-4xl font-extrabold"
              style={{ color: "#0D1B4B" }}
            >
              Our Core Competencies
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Comprehensive consultancy solutions tailored to East Africa&apos;s
              development landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm
                border-2 transition-all duration-200 hover:bg-[#0D1B4B] hover:text-white hover:border-[#0D1B4B]"
              style={{ borderColor: "#0D1B4B", color: "#0D1B4B" }}
            >
              View All Services
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#A8C800" }}
            >
              Our Work
            </span>
            <h2
              className="mt-2 text-3xl sm:text-4xl font-extrabold"
              style={{ color: "#0D1B4B" }}
            >
              Featured Projects
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Delivering impactful consultancy across Kenya and Somalia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm
                border-2 transition-all duration-200 hover:bg-[#0D1B4B] hover:text-white hover:border-[#0D1B4B]"
              style={{ borderColor: "#0D1B4B", color: "#0D1B4B" }}
            >
              View All Projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── PARTNERS STRIP ───────────────────────────────────── */}
      <section className="py-16" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#A8C800" }}
            >
              Our Partners
            </span>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-extrabold"
              style={{ color: "#0D1B4B" }}
            >
              Trusted By Leading Organisations
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="flex flex-col items-center justify-center gap-2 h-24 rounded-xl border-2
                  border-gray-100 bg-white px-3 py-2 transition-all hover:border-[#A8C800]"
              >
                {partner.logoSrc ? (
                  <Image
                    src={partner.logoSrc}
                    alt={partner.name}
                    width={100}
                    height={40}
                    className={`object-contain max-h-10 w-auto ${
                      partner.id === "alight" ? "invert" : ""
                    }`}
                    unoptimized={partner.logoSrc.endsWith(".svg")}
                  />
                ) : (
                  <span className="font-bold text-sm" style={{ color: "#0D1B4B" }}>
                    {partner.shortName}
                  </span>
                )}
                <span className="text-[10px] text-gray-400 text-center leading-tight">
                  {partner.shortName}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <section
        className="py-20"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Ready to Work With Us?
          </h2>
          <p className="text-white/70 mb-8 text-lg max-w-xl mx-auto">
            Let&apos;s discuss how NexGen Resilience Consulting can support your
            next project.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-sm
              transition-all duration-200 hover:opacity-90 hover:shadow-xl"
            style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
          >
            Start a Conversation
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
