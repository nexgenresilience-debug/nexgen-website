"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import PartnerGrid from "@/components/PartnerGrid";

export default function PartnersClient() {
  return (
    <>
      <section
        className="relative py-24 text-white overflow-hidden"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1560264280-88b68371db39?w=1600&auto=format&fit=crop"
            alt="Partnership handshake"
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
              Collaborations
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight">
              Our Trusted <span style={{ color: "#A8C800" }}>Partners</span>
            </h1>
            <p className="mt-4 text-white/70 max-w-2xl text-lg">
              Working with leading international and government organisations
              across East Africa and Somalia to drive meaningful development impact.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#A8C800" }}
            >
              Partnerships
            </span>
            <h2 className="mt-2 text-3xl font-extrabold" style={{ color: "#0D1B4B" }}>
              Our Partner Network
            </h2>
            <p className="mt-3 text-gray-600 max-w-xl mx-auto">
              We collaborate with globally recognised humanitarian, development,
              and government organisations across the region.
            </p>
          </div>
          <PartnerGrid />
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="text-2xl sm:text-3xl font-extrabold mb-4"
              style={{ color: "#0D1B4B" }}
            >
              Become a Partner
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              We are always open to new partnerships with organisations that
              share our commitment to sustainable development and community
              resilience in Somalia and East Africa.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm
                transition-all duration-200 hover:opacity-90"
              style={{ backgroundColor: "#A8C800", color: "#0D1B4B" }}
            >
              Partner With Us
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
