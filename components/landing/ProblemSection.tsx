"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const problems = [
  "Driving around without knowing if passengers are waiting",
  "Wasted fuel from unnecessary roaming",
  "Long idle waiting times at empty stops",
  "Inefficient routes with no demand visibility",
];

const solutions = [
  "Smart route awareness with live demand data",
  "Passenger demand heatmaps on your map",
  "Optimized pickups at active zones",
  "Higher productivity and daily earnings",
];

export default function ProblemSection() {
  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Problem"
          title="Stop Driving Blind"
          description="Traditional driving means guessing where passengers might be. PasaHero Driver changes everything with technology-powered route intelligence."
          className="mb-16"
        />

        <motion.div
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          {/* Without PasaHero */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-8 bg-red-50/50 border border-red-100"
          >
            <h3 className="text-lg font-semibold text-red-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                <X size={16} className="text-red-600" />
              </span>
              Without PasaHero
            </h3>
            <ul className="space-y-4">
              {problems.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-slate-600"
                >
                  <X size={18} className="text-red-400 shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* With PasaHero */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-8 gradient-primary text-white glow-blue-strong relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-white/10"
              animate={{ opacity: [0.1, 0.2, 0.1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <h3 className="relative text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Check size={16} />
              </span>
              With PasaHero Driver
            </h3>
            <ul className="relative space-y-4">
              {solutions.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check size={18} className="shrink-0 mt-0.5 opacity-90" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
