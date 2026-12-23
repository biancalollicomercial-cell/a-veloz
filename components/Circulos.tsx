"use client";
import { MotionConfig, motion } from "motion/react";
import type { treinamentos } from "@/lib/conteudo";

/** Quanto mais tempo juntos, maior o círculo. */
export function Circulos({ itens }: { itens: typeof treinamentos }) {
  const lado = itens.map((d) => Math.sqrt(d.peso) + 0.75);
  const total = lado.reduce((a, b) => a + b, 0) * 0.93;
  return (
    <MotionConfig reducedMotion="user">
      <ul className="flex items-end">
        {itens.map((d, i) => (
          <motion.li key={d.valor} data-surge style={{ width: `${(lado[i] / total) * 100}%`, marginLeft: i ? "-3.5%" : 0, zIndex: itens.length - i }}
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} whileHover={{ scale: 1.06, rotate: -4 }}
            transition={{ type: "spring", stiffness: 150, damping: 13, delay: i * 0.12 }}
            className={`relative flex aspect-square shrink-0 flex-col items-center justify-center rounded-full ${["bg-magenta text-tinta", "bg-[#cfcbcd] text-tinta", "bg-tinta text-papel"][i]}`}>
            <span className="titulo text-[clamp(2.2rem,6.4vw,6.4rem)] leading-[0.85]">{d.valor}</span>
            <span className="text-sm font-medium lg:text-lg">{d.unidade}</span>
          </motion.li>
        ))}
      </ul>
    </MotionConfig>
  );
}
