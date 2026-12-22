"use client";
import { motion, useReducedMotion } from "framer-motion";
import { cn, ease } from "./utils";

/**
 * Riscos de velocidade: os três traços amarelos que saem do "z" do logo.
 * Recurso gráfico único do app. Sempre amarelo, sempre os três juntos.
 */
export function SpeedStripes({
  className,
  animate = false,
  size = 28,
}: {
  className?: string;
  animate?: boolean;
  size?: number;
}) {
  const reduce = useReducedMotion();
  const bars = [
    "M1 24 L7 24 L5 9 L-1 9 Z",
    "M11 19 L16.5 19 L14 5 L8.5 5 Z",
    "M20.5 13 L25 13 L22 0 L17.5 0 Z",
  ];
  return (
    <svg
      viewBox="-1 0 27 24"
      width={size}
      height={(size * 24) / 27}
      className={cn("shrink-0 overflow-visible", className)}
      aria-hidden="true"
    >
      {bars.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="var(--color-brand-yellow)"
          initial={animate && !reduce ? { opacity: 0, x: -10 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: animate ? 0.08 * i : 0, duration: 0.32, ease }}
        />
      ))}
    </svg>
  );
}
