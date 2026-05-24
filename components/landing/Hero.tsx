"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import MapBackground from "@/components/ui/MapBackground";
import PhoneMockup from "@/components/ui/PhoneMockup";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-16 lg:pb-24">
      {/* Animated gradient background */}
      <div className="absolute inset-0 gradient-hero animate-gradient opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/80" />
      <MapBackground variant="hero" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-4 px-4 py-1.5 rounded-full text-sm font-medium text-primary bg-white/80 backdrop-blur border border-primary/20"
            >
              Built for Jeepney & White Bus Drivers
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-6"
            >
              Drive Smarter.{" "}
              <span className="gradient-text">Earn More.</span> Waste Less
              Time.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-600 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Stop driving blind. PasaHero Driver shows jeepney and white bus
              operators exactly where passengers are waiting — with live demand
              pins, traffic-aware routes, and assigned route info so you save
              fuel and earn more every trip.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center lg:justify-start"
            >
              <Link
                href={siteConfig.apkDownloadUrl}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white gradient-primary glow-blue-strong hover:opacity-95 transition-all hover:scale-[1.02]"
              >
                <Download size={20} />
                Download APK
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-6 justify-center lg:justify-start text-sm text-slate-600"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                Waiting demand pins
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Live GPS tracking
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-500" />
                Assigned routes
              </span>
            </motion.div>
          </div>

          {/* Right - Phone mockup */}
          <div className="relative flex justify-center lg:justify-end">
            <PhoneMockup variant="route" size="hero" className="lg:mr-8" />
          </div>
        </div>
      </div>
    </section>
  );
}
