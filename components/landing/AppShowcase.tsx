"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import PhoneMockup, { AppNavPreview } from "@/components/ui/PhoneMockup";

const showcases = [
  {
    variant: "route" as const,
    title: "Routes",
    description:
      "Live map with traffic-aware roads, waiting demand pins, your assigned route, and free-ride promos — built for jeepney and white bus operators.",
  },
  {
    variant: "profile" as const,
    title: "Profile",
    description:
      "View account details, check your assigned route from your terminal admin, and manage free-ride settings for your vehicle.",
  },
];

export default function AppShowcase() {
  return (
    <section id="app-showcase" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/30 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="App Preview"
          title="Two Simple Pages. Everything You Need."
          description="PasaHero Driver keeps it focused — just Routes and Profile. Designed exclusively for jeepney and white bus drivers on Philippine roads."
          className="mb-16"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <AppNavPreview active="route" />
          <p className="text-center text-sm text-slate-500 mt-3">
            Simple navigation — Routes &amp; Profile only
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 max-w-4xl mx-auto">
          {showcases.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="flex flex-col items-center text-center"
            >
              <PhoneMockup variant={item.variant} />
              <h3 className="mt-6 text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 max-w-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
