"use client";
import { MotionConfig, motion, useInView } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";

/** Entra na tela subindo um pouco, uma vez só. */
export function Surge({ children, className, atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div data-surge className={className} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: 0.8, delay: atraso, ease: [0.2, 0.7, 0.2, 1] }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/** Palavra que abre de estreita para larga, como uma porta, quando aparece. */
export function Abre({ children, ate, className }: { children: string; ate: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  return (
    <span ref={ref} data-aberta={visivel} style={{ "--ate": `${ate}%` } as CSSProperties} className={`abre ${className ?? ""}`}>
      {children}
    </span>
  );
}
