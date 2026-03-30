"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass-card";
import { SectionHeading } from "@/components/section-heading";

const team = [
  { name: "Aarav Menon", role: "Solution Architect" },
  { name: "Nina Shah", role: "Lead UI/UX Designer" },
  { name: "Ravi Kumar", role: "Engineering Manager" }
];

export default function AboutPage() {
  return (
    <div className="space-y-10 pb-8">
      <SectionHeading
        title="About NexaIT"
        subtitle="A product-focused technology partner for startups and enterprises."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            title: "Mission",
            content:
              "To help businesses accelerate growth with secure, scalable and delightful digital products."
          },
          {
            title: "Vision",
            content:
              "To be the most trusted global innovation partner for modern software platforms."
          }
        ].map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
          >
            <GlassCard className="glass-reflection h-full">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-white/75">{item.content}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <section>
        <SectionHeading title="Our Team" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <GlassCard className="glass-reflection">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-400/40 to-violet-400/40" />
                <h4 className="mt-4 text-xl font-semibold">{member.name}</h4>
                <p className="text-white/70">{member.role}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
