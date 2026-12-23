"use client";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { etapas } from "@/lib/conteudo";
import { Curva, Frase, Surge } from "./Movimento";

// Cada etapa é um cômodo visto primeiro pelo olho mágico. Ao rolar, o olho mágico cresce e você entra.
const cores = [
  { fundo: "#f4f3f1", texto: "#0b0a0b" }, { fundo: "#ff0051", texto: "#0b0a0b" }, { fundo: "#0b0a0b", texto: "#f4f3f1" },
  { fundo: "#cfcbcd", texto: "#0b0a0b" }, { fundo: "#0b0a0b", texto: "#f4f3f1" }, { fundo: "#ff0051", texto: "#0b0a0b" },
];
const PASSOS = etapas.length - 1;

function Comodo({ i, p }: { i: number; p: MotionValue<number> }) {
  const entrada = useTransform(p, i === 0 ? [0, 1] : [(i - 1 + 0.4) / PASSOS, i / PASSOS], i === 0 ? [1, 1] : [0, 1]);
  const olho = useTransform(p, i < 2 ? [0, 1] : [(i - 1) / PASSOS, (i - 1 + 0.2) / PASSOS], i < 2 ? [1, 1] : [0, 1]);
  const opacity = useTransform(entrada, [0.5, 0.85], [0, 1]);
  const x = useTransform(entrada, [0.5, 1], [120, 0]);
  const rotate = useTransform(entrada, [0.5, 1], [7, 0]);
  const placa = useTransform([entrada, olho] as MotionValue<number>[], ([e, o]: number[]) => o * Math.max(0, 1 - e * 5));
  const { nome, texto } = etapas[i];
  return (
    <li className="comodo" style={{ color: cores[i].texto }}>
      <motion.div className={`comodo ${i ? "comodo-olho" : ""}`} style={{ background: cores[i].fundo, "--p": entrada, "--v": olho } as never}>
        <motion.div className="comodo-texto margem flex h-full origin-bottom-left flex-col justify-start pt-[14svh] lg:w-[74%] lg:justify-center lg:pt-0" style={i ? { opacity, x, rotate } : undefined}>
          <span aria-hidden className="titulo text-[clamp(6rem,17vw,17rem)] leading-[0.8]">{i + 1}</span>
          <h3 className="titulo mt-5 text-[clamp(2.4rem,6.6vw,7rem)]">{nome}</h3>
          <p className="mt-5 max-w-[42ch] text-pretty text-lg leading-relaxed lg:text-2xl lg:leading-relaxed">{texto}</p>
        </motion.div>
      </motion.div>
      {i > 0 && <motion.span aria-hidden style={{ opacity: placa }} className="comodo-placa titulo pointer-events-none">{i + 1}</motion.span>}
    </li>
  );
}

export function Metodo() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Sobra um trecho no fim para a última etapa ser lida com calma.
  const p = useTransform(scrollYProgress, [0, 0.9], [0, 1]);
  const [atual, setAtual] = useState(0);
  useMotionValueEvent(p, "change", (v) => setAtual(Math.min(PASSOS, Math.max(0, Math.floor(v * PASSOS + 0.12)))));
  return (
    <section id="como-trabalho" className="bg-papel">
      <Curva de="tinta" />
      <div className="margem grid items-end gap-8 pb-[6vh] pt-[clamp(2rem,6vh,5rem)] lg:grid-cols-12">
        <h2 className="titulo text-[clamp(2.7rem,6.4vw,7rem)] lg:col-span-7"><Frase>Fórmula pronta eu deixo para a farmácia.</Frase></h2>
        <Surge className="lg:col-span-4 lg:col-start-9"><p className="text-lg leading-relaxed">Todo projeto parte da realidade da empresa ou do profissional que está na minha frente. O caminho tem seis etapas. O ritmo e o peso de cada uma quem dita é você.</p></Surge>
      </div>
      <div ref={ref} className="corredor relative h-[620svh]">
        <div className="corredor-palco sticky top-0 h-svh overflow-hidden">
          <ol>{etapas.map((e, i) => <Comodo key={e.nome} i={i} p={p} />)}</ol>
          <p aria-hidden className="corredor-conta margem absolute bottom-6 left-0 text-base font-semibold tabular-nums" style={{ color: cores[atual].texto }}>{atual + 1} de {etapas.length}</p>
        </div>
      </div>
    </section>
  );
}
