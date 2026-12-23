"use client";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { temasPalco } from "@/lib/conteudo";

function Linha({ t, i, p }: { t: string; i: number; p: MotionValue<number> }) {
  const lado = i % 2 ? 1 : -1;
  const x = useTransform(p, [0, 1], [`${lado * 7}vw`, `${lado * -7}vw`]);
  return (
    <motion.li style={{ x }} className={`tema titulo text-center text-[clamp(1.6rem,5.1vw,5.6rem)] ${i % 3 === 1 ? "text-magenta" : ""}`}>
      <span className="inline-block transition-transform duration-500 ease-porta hover:scale-110 hover:-rotate-2">{t}</span>
    </motion.li>
  );
}

/** Os temas passam uns pelos outros, em sentidos opostos, como conversa de coxia. */
export function Temas() {
  const ref = useRef<HTMLUListElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useTransform(scrollYProgress, [0, 1], parado ? [0.5, 0.5] : [0, 1]);
  return <ul ref={ref} className="mt-8 space-y-[0.3vw]">{temasPalco.map((t, i) => <Linha key={t} t={t} i={i} p={p} />)}</ul>;
}
