"use client";

import { motion } from "framer-motion";
import { orgChart } from "@/lib/data";

function OrgBox({ label, highlight = false }: { label: string; highlight?: boolean }) {
  return (
    <div
      className={`px-4 py-3 rounded-lg text-sm font-semibold text-center border-2 transition-all
        ${highlight
          ? "border-[#A8C800] text-white"
          : "border-[#A8C800]/30 text-[#0D1B4B]"
        }`}
      style={{ backgroundColor: highlight ? "#0D1B4B" : "#f0f4ff" }}
    >
      {label}
    </div>
  );
}

function ConnectorLine() {
  return (
    <div className="flex justify-center">
      <div className="w-0.5 h-6" style={{ backgroundColor: "#A8C800" }} />
    </div>
  );
}

function HorizontalConnector({ count }: { count: number }) {
  return (
    <div className="relative flex justify-center">
      <div
        className="absolute top-0 h-0.5"
        style={{
          backgroundColor: "#A8C800",
          width: `${(count - 1) * 25}%`,
        }}
      />
    </div>
  );
}

export default function OrgChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-md p-8 overflow-x-auto"
    >
      {/* Top tier */}
      <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
        {orgChart.topTier.map((node) => (
          <OrgBox key={node.role} label={node.role} highlight />
        ))}
      </div>

      <ConnectorLine />

      {/* Second tier: Field Supervisors */}
      <div className="max-w-2xl mx-auto">
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: orgChart.secondTier.count }).map((_, i) => (
            <OrgBox key={i} label={orgChart.secondTier.role} />
          ))}
        </div>
      </div>

      <ConnectorLine />

      {/* Third tier: Enumerators */}
      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: orgChart.thirdTier.count }).map((_, i) => (
            <OrgBox key={i} label={orgChart.thirdTier.role} />
          ))}
        </div>
      </div>

      <ConnectorLine />

      {/* Bottom tier: Community Focal Persons */}
      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-4 gap-3">
          {Array.from({ length: orgChart.bottomTier.count }).map((_, i) => (
            <OrgBox key={i} label={orgChart.bottomTier.role} />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-8 flex items-center gap-6 justify-center text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: "#0D1B4B" }} />
          <span>Leadership</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: "#f0f4ff", border: "1px solid #A8C800" }} />
          <span>Field Teams</span>
        </div>
      </div>
    </motion.div>
  );
}
