"use client";

import { motion } from "framer-motion";
import { Box } from "lucide-react";
import { iconMap } from "@/lib/icons";
import type { Service } from "@/lib/data";

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const Icon = iconMap[service.icon] ?? Box;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group bg-white rounded-xl border border-gray-100 p-6 flex flex-col gap-4
        shadow-sm hover:shadow-lg hover:border-[#A8C800] transition-all duration-300
        hover:-translate-y-1"
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: "#0D1B4B" }}
      >
        <Icon size={22} color="#A8C800" />
      </div>

      {/* Title */}
      <h3 className="font-bold text-base" style={{ color: "#0D1B4B" }}>
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-600 leading-relaxed flex-1">
        {service.description}
      </p>

      {/* Lime accent bottom bar on hover */}
      <div
        className="h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500"
        style={{ backgroundColor: "#A8C800" }}
      />
    </motion.div>
  );
}
