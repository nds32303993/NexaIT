"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";

const services = [
  {
    title: "Web Development",
    desc: "High-performance websites and SaaS platforms built with modern frameworks."
  },
  {
    title: "App Development",
    desc: "Cross-platform mobile apps with seamless user experiences and strong scalability."
  },
  {
    title: "UI/UX Design",
    desc: "Human-centered interfaces, design systems, and rapid prototyping workflows."
  },
  {
    title: "Backend Development",
    desc: "Robust APIs, cloud architecture, and secure data systems for mission-critical apps."
  }
];

export default function ServicesPage() {
  return (
    <div className="space-y-10 pb-8">
      <SectionHeading
        title="Our Services"
        subtitle="Complete product engineering from concept to launch."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service, idx) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <GlassCard className="h-full transition-all hover:border-cyan-300/30 hover:shadow-glow">
              <h3 className="text-2xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-white/75">{service.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
