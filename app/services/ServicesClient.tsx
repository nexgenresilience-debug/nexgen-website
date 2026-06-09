"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/lib/data";

export default function ServicesClient() {
  return (
    <>
      {/* ── PAGE HERO ─────────────────────────────────────── */}
      <section
        className="relative py-24 text-white overflow-hidden"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&auto=format&fit=crop"
            alt="Consultancy services"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div
          className="absolute left-0 top-0 bottom-0 w-1.5"
          style={{ backgroundColor: "#A8C800" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#A8C800" }}
            >
              What We Offer
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight">
              Our <span style={{ color: "#A8C800" }}>Services</span>
            </h1>
            <p className="mt-4 text-white/70 max-w-2xl text-lg">
              Comprehensive consultancy solutions tailored to East Africa&apos;s
              development landscape — from feasibility studies to MERL frameworks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2
            className="text-2xl sm:text-3xl font-extrabold mb-4"
            style={{ color: "#0D1B4B" }}
          >
            Need a Custom Solution?
          </h2>
          <p className="text-gray-600 mb-8">
            Our services are tailored to your specific context and objectives.
            Reach out to discuss how we can support your programme.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm
              transition-all duration-200 hover:opacity-90"
            style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
          >
            Get In Touch
          </a>
        </div>
      </section>
    </>
  );
}
