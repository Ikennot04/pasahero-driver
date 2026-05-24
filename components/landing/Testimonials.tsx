"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const testimonials = [
  {
    quote:
      "Before PasaHero, I'd drive around EDSA for hours hoping for passengers. Now I know exactly where to go. My daily income went up by almost 30%.",
    name: "Ricardo Santos",
    role: "Jeepney Driver",
    location: "Manila",
    rating: 5,
  },
  {
    quote:
      "Less waiting, more trips. The waiting demand pins tell me exactly where passengers are — I head straight to the busy zones on my white bus route.",
    name: "Maria Dela Cruz",
    role: "White Bus Driver",
    location: "Cebu",
    rating: 5,
  },
  {
    quote:
      "Fuel savings alone made it worth it. I'm not roaming empty on my jeepney route anymore. Passengers find me faster, and I finish smarter.",
    name: "Juan Reyes",
    role: "Jeepney Driver",
    location: "Davao",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by Jeepney & White Bus Operators"
          description="Hear from jeepney and white bus operators who transformed their daily routes with PasaHero."
          className="mb-16"
        />

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col">
                <motion.div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </motion.div>
                <p className="text-slate-700 leading-relaxed flex-1 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">
                    {t.role} · {t.location}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
