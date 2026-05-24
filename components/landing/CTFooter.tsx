"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import MapBackground from "@/components/ui/MapBackground";
import logo from "@/assets/pasahero_logo.png";
import { siteConfig } from "@/lib/site-config";

export default function CTFooter() {
  return (
    <footer className="relative">
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <motion.div className="absolute inset-0 gradient-hero animate-gradient" />
        <div className="absolute inset-0 bg-white/40" />
        <MapBackground variant="subtle" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6"
          >
            Stop Driving Blind.{" "}
            <span className="gradient-text">Start Driving Smart.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto"
          >
            Join jeepney and white bus operators who are earning more, wasting
            less fuel, and finding passengers faster with PasaHero Driver.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex justify-center"
          >
            <Link
              href={siteConfig.apkDownloadUrl}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white gradient-primary glow-blue-strong hover:opacity-95 transition-all"
            >
              <Download size={20} />
              Download App
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="bg-slate-900 text-slate-300 py-12">
        <motion.div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center">
              <Image
                src={logo}
                alt="PasaHero Driver"
                width={300}
                height={150}
                className="h-35 w-auto brightness-0 invert opacity-90"
              />
            </Link>
            <div className="flex flex-wrap gap-6 justify-center text-sm">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} PasaHero Driver. All rights reserved.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
