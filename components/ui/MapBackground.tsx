"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const ROUTE_SCREEN = "/app-screenshots/route-full.png";

interface MapBackgroundProps {
  className?: string;
  variant?: "hero" | "subtle";
}

export default function MapBackground({
  className = "",
  variant = "hero",
}: MapBackgroundProps) {
  const opacity = variant === "hero" ? "opacity-35" : "opacity-18";

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden
    >
      <motion.div
        className={`absolute -inset-[10%] origin-center ${opacity}`}
        animate={{ scale: [1, 1.03, 1], x: [0, -8, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      >
        <Image
          src={ROUTE_SCREEN}
          alt=""
          fill
          className="object-cover object-top"
          sizes="100vw"
          priority={variant === "hero"}
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/45 to-white/85" />

      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl animate-float"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary blur-3xl animate-float"
        animate={{ scale: [1.2, 1, 1.2] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
      />
    </div>
  );
}
