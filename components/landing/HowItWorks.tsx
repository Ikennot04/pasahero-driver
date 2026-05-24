"use client";

import { motion } from "framer-motion";
import { Smartphone, Radar, Navigation } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    icon: Smartphone,
    title: "Open the Routes page",
    description:
      "Launch PasaHero Driver and open Routes — your live map with traffic, demand pins, and assigned route.",
  },
  {
    icon: Radar,
    title: "See waiting demand on the map",
    description:
      "Green, yellow, and red pins show how many passengers are waiting at each stop along your jeepney or white bus route.",
  },
  {
    icon: Navigation,
    title: "Drive to active pickup zones",
    description:
      "Head straight to high-demand areas, check your route assignment in Profile, and maximize every trip.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="Three Steps to Smarter Driving"
          description="Get started in minutes on your jeepney or white bus — open Routes, read the demand pins, and drive."
          className="mb-16"
        />

        <div className="relative">
          {/* Connecting line - desktop */}
          <svg
            className="hidden lg:block absolute top-24 left-[16%] right-[16%] h-1"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              y1="0"
              x2="100%"
              y2="0"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              strokeDasharray="8 8"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2 }}
              className="animate-dash"
            />
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0062CA" />
                <stop offset="100%" stopColor="#EDF3F8" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative text-center"
              >
                <div className="relative inline-flex flex-col items-center">
                  <motion.div
                    className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mb-6 glow-blue-strong"
                    whileHover={{ scale: 1.05 }}
                  >
                    <step.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 max-w-xs mx-auto">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
