"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail } from "lucide-react";
import OrgChart from "@/components/OrgChart";

export default function TeamClient() {
  return (
    <>
      <section
        className="relative py-24 text-white overflow-hidden"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&auto=format&fit=crop"
            alt="Team collaboration"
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
              Who We Are
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight">
              Our <span style={{ color: "#A8C800" }}>Team</span>
            </h1>
            <p className="mt-4 text-white/70 max-w-2xl text-lg">
              Our experienced team combines deep local expertise with global
              best practices to deliver results that matter.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#A8C800" }}
            >
              Leadership
            </span>
            <h2 className="mt-2 text-3xl font-extrabold" style={{ color: "#0D1B4B" }}>
              Meet Our Managing Director
            </h2>
          </div>

          <div className="max-w-xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg border-2 overflow-hidden"
              style={{ borderColor: "#A8C800" }}
            >
              <div className="h-3" style={{ backgroundColor: "#A8C800" }} />
              <div className="p-8">
                <div className="flex items-center gap-5 mb-6">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-extrabold flex-shrink-0"
                    style={{ backgroundColor: "#0D1B4B" }}
                  >
                    H
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold" style={{ color: "#0D1B4B" }}>
                      Hassan Abdirizack Mohamed
                    </h3>
                    <p className="text-sm font-semibold" style={{ color: "#A8C800" }}>
                      Managing Director
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Hassan leads NexGen Resilience Consulting with a vision to
                  position the firm as the leading development consultancy in
                  Somalia and East Africa. With extensive experience across
                  research, governance, and humanitarian programming, he
                  combines strategic insight with a deep commitment to
                  locally-driven, sustainable development outcomes.
                </p>

                <div className="space-y-3 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    <Phone size={15} style={{ color: "#A8C800" }} />
                    <div className="text-sm text-gray-600">
                      <a href="tel:+254725618366" className="hover:text-[#0D1B4B] transition-colors">
                        +254 725 618 366
                      </a>
                      {" · "}
                      <a href="tel:+252615588662" className="hover:text-[#0D1B4B] transition-colors">
                        +252 61 558 8662
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={15} style={{ color: "#A8C800" }} />
                    <a
                      href="mailto:nexgenresilience@gmail.com"
                      className="text-sm text-gray-600 hover:text-[#0D1B4B] transition-colors"
                    >
                      nexgenresilience@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "#A8C800" }}
            >
              Structure
            </span>
            <h2 className="mt-2 text-3xl font-extrabold" style={{ color: "#0D1B4B" }}>
              Organisational Structure
            </h2>
            <p className="mt-3 text-gray-600">
              Our field-ready team structure ensures quality delivery from
              leadership through to community engagement.
            </p>
          </div>
          <OrgChart />
        </div>
      </section>
    </>
  );
}
