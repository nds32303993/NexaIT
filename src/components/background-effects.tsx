"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function BackgroundEffects() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 20;
      const y = (event.clientY / window.innerHeight - 0.5) * 20;
      setPosition({ x, y });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[length:200%_200%] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#020617] animate-gradientShift" />
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", damping: 45, stiffness: 120 }}
        className="absolute left-[10%] top-[20%] h-60 w-60 rounded-full bg-blue-500/20 blur-3xl"
      />
      <motion.div
        animate={{ x: -position.x, y: -position.y }}
        transition={{ type: "spring", damping: 45, stiffness: 120 }}
        className="absolute right-[12%] top-[35%] h-72 w-72 rounded-full bg-violet-500/20 blur-3xl"
      />
      <motion.div
        animate={{ x: position.x * 0.4, y: -position.y * 0.5 }}
        transition={{ type: "spring", damping: 45, stiffness: 120 }}
        className="absolute bottom-[8%] left-[45%] h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl"
      />
    </div>
  );
}
