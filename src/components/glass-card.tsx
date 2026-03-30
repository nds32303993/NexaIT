import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = HTMLAttributes<HTMLDivElement>;

export function GlassCard({ className, children, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-6 shadow-lg backdrop-blur-lg",
        "transition duration-300 hover:shadow-glow",
        className
      )}
      {...props}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
        <div className="absolute -inset-1 rounded-2xl border border-cyan-300/20" />
        <div className="absolute left-0 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-white/0 via-white/15 to-white/0 animate-shine" />
      </div>
      {children}
    </div>
  );
}
