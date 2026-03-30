"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";

const projects = [
  {
    title: "FinTrack Dashboard",
    stack: "Next.js, Node.js, PostgreSQL",
    image: "/portfolio-fintrack.svg",
    alt: "FinTrack analytics dashboard interface"
  },
  {
    title: "MediCare App",
    stack: "React Native, Firebase, Express",
    image: "/portfolio-medicare.svg",
    alt: "MediCare mobile app interface preview"
  },
  {
    title: "LogiFlow Suite",
    stack: "Next.js, NestJS, MongoDB",
    image: "/portfolio-logiflow.svg",
    alt: "LogiFlow logistics platform interface"
  }
];

export default function PortfolioPage() {
  return (
    <div className="space-y-10 pb-8">
      <SectionHeading
        title="Portfolio"
        subtitle="A snapshot of products delivered for diverse industries."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.12 }}
          >
            <GlassCard className="h-full">
              <div className="relative h-44 overflow-hidden rounded-xl border border-white/20">
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="mt-4 text-xl font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-white/70">{project.stack}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
