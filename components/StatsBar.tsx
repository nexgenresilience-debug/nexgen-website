"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export default function StatsBar() {
  return (
    <section style={{ backgroundColor: "#A8C800" }} className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="text-center"
            >
              <div
                className="text-3xl font-extrabold"
                style={{ color: "#0D1B4B" }}
              >
                {stat.value}
              </div>
              <div className="text-sm font-semibold mt-1" style={{ color: "#0D1B4B" }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
