"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GlassCard from "@/components/ui/GlassCard";

const stats = [
  { value: 35, suffix: "%", label: "Less fuel wasted" },
  { value: 2.4, suffix: "x", label: "Faster pickups", decimals: 1 },
  { value: 40, suffix: "%", label: "More completed trips" },
  { value: 28, suffix: "%", label: "Increased driver earnings" },
  { value: 50, suffix: "%", label: "Reduced idle time" },
];

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 lg:py-28 bg-secondary/50 relative">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <SectionHeading
          eyebrow="Benefits"
          title="Real Results for Real Drivers"
          description="Drivers using PasaHero report measurable improvements in earnings, efficiency, and daily satisfaction."
          className="mb-16"
        />

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {stats.map((stat, i) => (
            <GlassCard key={stat.label} hover={true} className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="text-4xl sm:text-5xl font-bold gradient-text mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                </p>
                <p className="text-sm font-medium text-slate-600">
                  {stat.label}
                </p>
              </motion.div>
            </GlassCard>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
