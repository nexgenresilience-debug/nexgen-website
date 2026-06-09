"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { partners } from "@/lib/data";

function PartnerCard({
  partner,
  index,
}: {
  partner: (typeof partners)[0];
  index: number;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      key={partner.id}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="group flex flex-col items-center justify-between gap-3 p-5 rounded-xl
        border-2 border-gray-100 bg-white hover:border-[#A8C800] hover:shadow-md
        transition-all duration-300 min-h-[140px]"
    >
      {/* Logo area */}
      <div className="flex-1 flex items-center justify-center w-full">
        {partner.logoSrc && !imgError ? (
          <div className="relative w-full h-16 flex items-center justify-center">
            <Image
              src={partner.logoSrc}
              alt={`${partner.name} logo`}
              width={160}
              height={64}
              className={`object-contain max-h-16 w-auto mx-auto ${
                // Invert white logos for light background (Alight SVG is white on transparent)
                partner.id === "alight" ? "invert" : ""
              }`}
              onError={() => setImgError(true)}
              unoptimized={partner.logoSrc.endsWith(".svg")}
            />
          </div>
        ) : (
          // Fallback styled box if image fails to load
          <div
            className="w-full h-16 rounded-lg flex items-center justify-center
              text-sm font-extrabold tracking-wide px-2 text-center"
            style={{
              backgroundColor:
                partner.category === "government" ? "#0D1B4B" : "#f0f4ff",
              color:
                partner.category === "government" ? "#A8C800" : "#0D1B4B",
            }}
          >
            {partner.shortName}
          </div>
        )}
      </div>

      {/* Partner name */}
      <div className="text-center space-y-1">
        <p className="text-xs font-semibold text-gray-800 leading-snug">
          {partner.name}
        </p>
        {/* Category badge */}
        <span
          className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${
            partner.category === "government"
              ? "bg-[#0D1B4B]/10 text-[#0D1B4B]"
              : "bg-[#A8C800]/20 text-[#5a6e00]"
          }`}
        >
          {partner.category === "government" ? "Government" : "Int'l NGO"}
        </span>
      </div>
    </motion.div>
  );
}

export default function PartnerGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {partners.map((partner, i) => (
        <PartnerCard key={partner.id} partner={partner} index={i} />
      ))}
    </div>
  );
}
