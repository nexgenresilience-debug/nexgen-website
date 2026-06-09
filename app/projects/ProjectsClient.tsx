"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export default function ProjectsClient() {
  return (
    <>
      <section
        className="relative py-24 text-white overflow-hidden"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <div className="absolute inset-0 opacity-10">
          <Image
            src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1600&auto=format&fit=crop"
            alt="Fieldwork in East Africa"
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
              Our Portfolio
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold leading-tight">
              Project <span style={{ color: "#A8C800" }}>Portfolio</span>
            </h1>
            <p className="mt-4 text-white/70 max-w-2xl text-lg">
              A portfolio of impactful consultancy projects across Kenya and
              Somalia — delivering evidence-based results for development partners.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20" style={{ backgroundColor: "#F5F5F5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-3 mb-10 flex-wrap">
            {[
              { label: "All Projects", active: true },
              { label: "🇰🇪 Kenya", active: false },
              { label: "🇸🇴 Somalia", active: false },
            ].map((tag) => (
              <span
                key={tag.label}
                className={`px-4 py-2 rounded-full text-sm font-semibold border-2 ${
                  tag.active ? "text-[#0D1B4B]" : "border-gray-200 text-gray-500"
                }`}
                style={
                  tag.active
                    ? { backgroundColor: "#A8C800", borderColor: "#A8C800" }
                    : {}
                }
              >
                {tag.label}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
