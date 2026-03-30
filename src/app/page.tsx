"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass-card";
import { Button } from "@/components/ui/button";

const floatingCards = [
  { title: "Cloud Native", delay: 0.1 },
  { title: "AI Integrations", delay: 0.25 },
  { title: "Enterprise Security", delay: 0.4 }
];

export default function HomePage() {
  return (
    <div className="space-y-16 pb-10">
      <section className="relative overflow-hidden rounded-2xl">
        <GlassCard className="glass-reflection p-8 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl space-y-5"
          >
            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-wider">
              Modern IT Services
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              We Build Scalable Web &amp; Mobile Solutions
            </h1>
            <p className="text-white/75 md:text-lg">
              From product strategy to deployment, we deliver high-performance software with
              sleek user experiences.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact">
                <Button size="lg">Get Started</Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg">
                  Contact
                </Button>
              </Link>
            </div>
          </motion.div>
        </GlassCard>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {floatingCards.map((card) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: card.delay }}
              className="animate-float"
              style={{ animationDelay: `${card.delay}s` }}
            >
              <GlassCard className="text-center">
                <p className="text-sm text-white/75">Focused Capability</p>
                <h3 className="mt-2 text-lg font-semibold">{card.title}</h3>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
