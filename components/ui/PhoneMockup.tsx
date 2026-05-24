"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Route, User } from "lucide-react";

export type PhoneMockupVariant = "route" | "profile";

const ROUTE_SCREEN = "/app-screenshots/route-full.png";

interface PhoneMockupProps {
  variant?: PhoneMockupVariant;
  className?: string;
  /** Larger frame for hero introduction */
  size?: "default" | "hero";
}

export default function PhoneMockup({
  variant = "route",
  className = "",
  size = "default",
}: PhoneMockupProps) {
  const frameClass =
    size === "hero"
      ? "w-[300px] sm:w-[320px] lg:w-[340px]"
      : "w-[280px] sm:w-[300px]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className={`relative mx-auto ${className}`}
    >
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={`relative ${frameClass} mx-auto rounded-[2.5rem] border-[8px] border-slate-800 bg-slate-900 shadow-2xl glow-blue-strong overflow-hidden`}
      >
        <div className="relative aspect-[9/19.5] bg-white overflow-hidden">
          {variant === "route" ? (
            <RouteScreen priority={size === "hero"} />
          ) : (
            <Image
              src="/app-screenshots/profile.png"
              alt="PasaHero Driver Profile screen"
              fill
              className="object-cover object-top"
              sizes="340px"
            />
          )}
        </div>
      </motion.div>

      <div className="absolute -inset-8 bg-gradient-to-br from-primary/20 to-secondary/40 rounded-full blur-3xl -z-10" />
    </motion.div>
  );
}

function RouteScreen({ priority = false }: { priority?: boolean }) {
  return (
    <Image
      src={ROUTE_SCREEN}
      alt="PasaHero Driver Routes — full map with waiting demand and live tracking"
      fill
      className="object-cover object-top"
      sizes="340px"
      priority={priority}
    />
  );
}

/** Compact bottom-nav preview for marketing sections */
export function AppNavPreview({ active }: { active: PhoneMockupVariant }) {
  return (
    <div className="flex items-center justify-around py-3 px-6 bg-white border border-primary/10 rounded-2xl shadow-sm max-w-xs mx-auto">
      <div
        className={`flex flex-col items-center gap-1 ${
          active === "route" ? "text-primary" : "text-slate-400"
        }`}
      >
        <Route size={22} strokeWidth={active === "route" ? 2.5 : 2} />
        <span className="text-xs font-medium">Routes</span>
      </div>
      <div
        className={`flex flex-col items-center gap-1 ${
          active === "profile" ? "text-primary" : "text-slate-400"
        }`}
      >
        <User size={22} strokeWidth={active === "profile" ? 2.5 : 2} />
        <span className="text-xs font-medium">Profile</span>
      </div>
    </div>
  );
}
