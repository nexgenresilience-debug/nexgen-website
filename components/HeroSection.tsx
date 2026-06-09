"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden clip-diagonal"
      style={{ backgroundColor: "#0D1B4B" }}
    >
      {/* Background image overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&auto=format&fit=crop"
          alt="Team collaborating in East Africa"
          fill
          priority
          className="object-cover opacity-20"
          sizes="100vw"
        />
      </div>

      {/* Diagonal lime accent bar */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1.5 md:w-2"
        style={{ backgroundColor: "#A8C800" }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
            style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D1B4B]" />
            Somalia & East Africa
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight"
          >
            Driving Change,{" "}
            <span style={{ color: "#A8C800" }}>Building Resilience,</span>{" "}
            Empowering Communities
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 text-lg text-white/80 leading-relaxed max-w-2xl"
          >
            Expert consultancy services across governance, economic resilience,
            and sustainable development in Somalia and East Africa.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm
                transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:gap-3"
              style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
            >
              Our Services
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm
                border-2 text-white transition-all duration-200 hover:bg-white/10"
              style={{ borderColor: "rgba(255,255,255,0.5)" }}
            >
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
