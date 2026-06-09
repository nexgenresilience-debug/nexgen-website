"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle, Quote, Box } from "lucide-react";
import { iconMap } from "@/lib/icons";
import { visionPillars, missionCommitments } from "@/lib/data";

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}) {
  return (
    <div className="text-center mb-12">
      <span
        className="text-xs font-bold uppercase tracking-widest"
        style={{ color: "#A8C800" }}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-2 text-3xl sm:text-4xl font-extrabold ${light ? "text-white" : ""}`}
        style={light ? {} : { color: "#0D1B4B" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 max-w-2xl mx-auto ${light ? "text-white/70" : "text-gray-600"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function AboutClient() {
  return (
    <>
      {/* ── PAGE HERO ──────────────────────────────────────── */}
      <section
        className="relative py-24 text-white overflow-hidden"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=1600&auto=format&fit=crop"
            alt="Team meeting"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        {/* Lime diagonal accent */}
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
              Who We Are
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight">
              About NexGen Resilience<br />
              <span style={{ color: "#A8C800" }}>Consulting</span>
            </h1>
            <p className="mt-4 text-white/70 max-w-2xl text-lg">
              A premier consultancy firm based in Mogadishu, dedicated to
              delivering innovative, impactful solutions across Somalia and East Africa.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── COMPANY INTRODUCTION ───────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="space-y-6"
            >
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#A8C800" }}
              >
                Our Story
              </span>
              <h2
                className="text-3xl sm:text-4xl font-extrabold leading-tight"
                style={{ color: "#0D1B4B" }}
              >
                Delivering Innovation in Development Consultancy
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  NexGen Resilience Consulting Company is a premier consultancy
                  firm based in Muqdisho (Mogadishu), Somalia, dedicated to
                  delivering innovative, high-quality, and impactful solutions
                  to governments, international organisations, NGOs, and
                  private sector clients across Somalia and East Africa.
                </p>
                <p>
                  Founded in 2024, we combine rigorous technical expertise with
                  deep local knowledge to tackle the region&apos;s most complex
                  development challenges. Our multidisciplinary team brings
                  together specialists in research, monitoring and evaluation,
                  economic development, environmental management, and capacity
                  building.
                </p>
                <p>
                  We are committed to producing evidence-based solutions that
                  are contextually appropriate, sustainable, and transformative.
                  From feasibility studies and baseline assessments to
                  comprehensive MERL frameworks and policy advocacy, we deliver
                  across the full consultancy spectrum.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative h-80 lg:h-[460px] rounded-2xl overflow-hidden shadow-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop"
                alt="NexGen team at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Lime border accent */}
              <div
                className="absolute inset-0 rounded-2xl border-4"
                style={{ borderColor: "#A8C800", opacity: 0.3 }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VISION PILLARS ─────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Vision"
            title="Four Pillars of Our Vision"
            subtitle="The principles that guide everything we do at NexGen Resilience Consulting."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visionPillars.map((pillar, i) => {
              const Icon = iconMap[pillar.icon] ?? Box;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100
                    hover:shadow-md hover:border-[#A8C800] transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: "#0D1B4B" }}
                  >
                    <Icon size={22} color="#A8C800" />
                  </div>
                  <h3
                    className="font-bold text-base mb-2"
                    style={{ color: "#0D1B4B" }}
                  >
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MISSION ────────────────────────────────────────── */}
      <section
        className="py-20 text-white"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Mission"
            title="Five Commitments We Make"
            subtitle="Our mission is to drive sustainable development and resilience through expert consultancy."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {missionCommitments.map((commitment, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-4 p-5 rounded-xl"
                style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
              >
                <CheckCircle
                  size={20}
                  className="flex-shrink-0 mt-0.5"
                  style={{ color: "#A8C800" }}
                />
                <p className="text-sm text-white/80 leading-relaxed">
                  {commitment}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MD WELCOME MESSAGE ─────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative rounded-2xl p-8 sm:p-12 shadow-lg border border-gray-100"
            style={{ backgroundColor: "#F5F5F5" }}
          >
            {/* Large decorative quote mark */}
            <Quote
              size={60}
              className="absolute top-6 left-6 opacity-10"
              style={{ color: "#0D1B4B" }}
            />
            <div className="relative z-10">
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "#A8C800" }}
              >
                A Message from Our Managing Director
              </span>
              <blockquote className="mt-4 text-lg text-gray-700 leading-relaxed italic">
                &ldquo;At NexGen Resilience Consulting, we are driven by a
                singular purpose: to be the trusted partner that helps our
                clients navigate complexity and deliver lasting impact. Somalia
                and East Africa are at a critical juncture of transformation,
                and we believe that evidence-based, locally-grounded
                consultancy has a vital role to play in shaping that future.
                We bring together the best of local knowledge and global
                expertise to design solutions that are not only technically
                rigorous but genuinely transformative for the communities we
                serve. I am proud of what our team has built and deeply
                committed to the journey ahead.&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
                  style={{ backgroundColor: "#0D1B4B" }}
                >
                  H
                </div>
                <div>
                  <p
                    className="font-bold text-sm"
                    style={{ color: "#0D1B4B" }}
                  >
                    Hassan Abdirizack Mohamed
                  </p>
                  <p className="text-xs text-gray-500">
                    Managing Director, NexGen Resilience Consulting
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
