"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import type { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group bg-white rounded-xl overflow-hidden border border-gray-100
        shadow-sm hover:shadow-xl hover:border-l-4 transition-all duration-300"
      style={{ borderLeftColor: "transparent" }}
      onMouseEnter={(e) =>
        ((e.currentTarget as HTMLElement).style.borderLeftColor = "#A8C800")
      }
      onMouseLeave={(e) =>
        ((e.currentTarget as HTMLElement).style.borderLeftColor = "transparent")
      }
    >
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Sector badge */}
        <span
          className="absolute top-3 right-3 px-2 py-1 text-xs font-semibold rounded-full"
          style={{ backgroundColor: "#0D1B4B", color: "#A8C800" }}
        >
          {project.sector}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3">
        {/* Location */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <MapPin size={13} />
          <span>
            {project.flag} {project.location}, {project.country}
          </span>
        </div>

        {/* Title */}
        <h3
          className="font-bold text-base leading-snug"
          style={{ color: "#0D1B4B" }}
        >
          {project.title}
        </h3>

        {/* Overview */}
        <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
          {project.overview}
        </p>

        {/* Outcome */}
        <div
          className="mt-1 pt-3 border-t border-gray-100"
        >
          <p className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "#A8C800" }}>
            Outcome
          </p>
          <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
            {project.outcome}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
