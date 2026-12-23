"use client";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

const historia = "Antes do palco, teve porta. Eu vendi colchão de porta em porta. Ninguém tinha pedido nada, ninguém estava me esperando. Era eu, um colchão e uma porta fechada. Foi ali que eu aprendi a prospectar.";

function Palavra({ p, de, ate, children }: { p: MotionValue<number>; de: number; ate: number; children: string }) {
  const opacity = useTransform(p, [de, ate], [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function Soleira() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.85"] });
  const palavras = historia.split(" ");
  return (
    <section ref={ref} aria-label="Onde começou" className="margem bg-magenta pb-[14svh] pt-[6svh]">
      <p className="titulo max-w-[25ch] !text-wrap text-[clamp(2.27rem,5.92vw,6.4rem)]">
        {palavras.map((w, i) => (
          <Palavra key={i} p={scrollYProgress} de={i / palavras.length} ate={(i + 2) / palavras.length}>{w}</Palavra>
        ))}
      </p>
    </section>
  );
}
