"use client";

import { motion } from "framer-motion";
import {
  Radar,
  Route,
  Activity,
  Map,
  Users,
  Fuel,
  Navigation,
  Bell,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const features = [
  {
    icon: Radar,
    title: "Waiting Demand Pins",
    description:
      "Green, yellow, and red pins show 1–15, 16–30, or 31+ passengers waiting at each stop.",
  },
  {
    icon: Route,
    title: "Assigned Route Display",
    description:
      "See your terminal-assigned route on the map with route number and free-ride status.",
  },
  {
    icon: Activity,
    title: "Traffic-Aware Roads",
    description:
      "Road segments color-coded green, yellow, and red so you know traffic conditions ahead.",
  },
  {
    icon: Map,
    title: "Live Map on Routes Page",
    description:
      "Google Maps-style view with your vehicle position, demand pins, and active route line.",
  },
  {
    icon: Users,
    title: "Faster Passenger Pickups",
    description:
      "Drive directly to stops with waiting passengers instead of roaming empty.",
  },
  {
    icon: Fuel,
    title: "Fuel Efficiency",
    description:
      "Reduce unnecessary driving by heading straight to demand on your jeepney or white bus route.",
  },
  {
    icon: Navigation,
    title: "Live GPS Tracking",
    description:
      "Precise location tracking with a one-tap recenter button on the Routes map.",
  },
  {
    icon: Bell,
    title: "Profile & Route Management",
    description:
      "Check account details, assigned route, and free-ride promos from the Profile page.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-secondary/50 relative">
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <SectionHeading
          eyebrow="Features"
          title="Everything You Need to Drive Smarter"
          description="Purpose-built tools for jeepney and white bus operators who want to earn more and waste less."
          className="mb-16"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <GlassCard className="h-full">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 glow-blue">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
