"use client";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { etapas } from "@/lib/conteudo";
import { Surge } from "./Movimento";

// Cada etapa é um cômodo. A porta do próximo já aparece no canto; ao rolar, você passa por ela.
const cores = [
  { fundo: "#f4f3f1", texto: "#0b0a0b" }, { fundo: "#cfcbcd", texto: "#0b0a0b" }, { fundo: "#3a3639", texto: "#f4f3f1" },
  { fundo: "#0b0a0b", texto: "#f4f3f1" }, { fundo: "#f4f3f1", texto: "#0b0a0b" }, { fundo: "#ff0051", texto: "#0b0a0b" },
];
const PASSOS = etapas.length - 1;

function Comodo({ i, p }: { i: number; p: MotionValue<number> }) {
  const inicio = (i - 1 + 0.4) / PASSOS;
  const fim = i / PASSOS;
  const entrada = useTransform(p, i === 0 ? [0, 1] : [inicio, fim], i === 0 ? [1, 1] : [0, 1]);
  const opacity = useTransform(entrada, [0.72, 1], [0, 1]);
  const x = useTransform(entrada, [0.72, 1], [40, 0]);
  const placa = useTransform(entrada, [0, 0.25], [1, 0]);
  // A porta só aparece quando o visitante já está no cômodo anterior.
  const visivel = useTransform(p, i < 2 ? [0, 1] : [(i - 1 - 0.05) / PASSOS, (i - 1 + 0.08) / PASSOS], i < 2 ? [1, 1] : [0, 1]);
  const { nome, texto } = etapas[i];
  return (
    <motion.li className="comodo" style={{ color: cores[i].texto, opacity: visivel }}>
      <motion.div className="comodo comodo-porta" style={{ background: cores[i].fundo, "--p": entrada } as never}>
        <motion.div className="comodo-texto margem flex h-full flex-col justify-start pt-[15svh] lg:w-[72%] lg:justify-center lg:pt-0" style={i ? { opacity, x } : undefined}>
          <span aria-hidden className="titulo text-[clamp(5rem,13vw,13rem)] leading-[0.8]">{i + 1}</span>
          <h3 className="titulo mt-6 text-[clamp(2.9rem,8vw,8.6rem)]">{nome}</h3>
          <p className="mt-6 max-w-[42ch] text-pretty text-lg leading-relaxed lg:text-2xl lg:leading-relaxed">{texto}</p>
        </motion.div>
      </motion.div>
      {i > 0 && (
        <motion.span aria-hidden style={{ opacity: placa }} className="comodo-placa titulo pointer-events-none absolute p-4 text-5xl lg:p-6 lg:text-7xl">{i + 1}<span className="absolute right-[7%] top-[52%] size-3 rounded-full bg-current lg:size-4" /></motion.span>
      )}
    </motion.li>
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
      <div className="margem grid items-end gap-8 pb-[8vh] pt-[clamp(6rem,16vh,12rem)] lg:grid-cols-12">
        <Surge className="lg:col-span-7"><h2 className="titulo text-[clamp(3rem,7.4vw,8rem)]">Fórmula pronta eu deixo para a farmácia.</h2></Surge>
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
