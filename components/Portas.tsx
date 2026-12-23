"use client";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Curva, Flutua, Frase } from "./Movimento";
import { frentes } from "@/lib/conteudo";

/** Três portas. No mouse, abrem ao passar. No toque, abrem ao chegar na tela. */
function Porta({ id, n, nome, para }: (typeof frentes)[number]) {
  const ref = useRef<HTMLAnchorElement>(null);
  const naTela = useInView(ref, { margin: "-38% 0px -38% 0px" });
  return (
    <a ref={ref} href={`#${id}`} data-tela={naTela} className="vao group relative block aspect-[4/5] sm:aspect-[3/4] lg:aspect-[10/19] lg:max-h-[82svh] lg:w-full">
      <span className="absolute arco inset-0 flex flex-col justify-end gap-6 bg-magenta p-7 pb-10 text-center text-tinta lg:p-8 lg:pb-12">
        <span className="mx-auto max-w-[18ch] text-balance text-xl font-medium leading-snug lg:text-[1.35rem]">{para}</span>
        <span className="titulo text-5xl lg:text-6xl">Entrar</span>
      </span>
      <span className="folha arco [transform-style:preserve-3d] absolute inset-0 flex flex-col gap-[4%] bg-papel p-5 text-tinta [--dobradica:left] [transform:rotateY(-13deg)] group-hover:[transform:rotateY(-104deg)] group-focus-visible:[transform:rotateY(-104deg)] lg:p-6 [@media(hover:none)]:group-data-[tela=true]:[transform:rotateY(-104deg)]">
        <span aria-hidden className="almofada arco titulo flex flex-[3] items-center justify-center p-[7%] text-[clamp(5.04rem,8.8vw,8.8rem)] leading-[0.8]"><span className="frente">{n}</span></span>
        <span aria-hidden className="absolute right-[2.2%] top-[57%] size-5 rounded-full bg-magenta" />
        <span className="almofada titulo flex flex-[2] items-center justify-center rounded-[2rem] p-[4%] text-[clamp(2.18rem,3.52vw,3.68rem)]"><span className="frente">{nome}</span></span>
      </span>
    </a>
  );
}

export function Portas() {
  return (
    <section id="atuacao" className="overflow-clip bg-tinta text-papel">
      <Curva de="papel" />
      <div className="margem pb-[clamp(4rem,10vh,8rem)] pt-[clamp(1rem,4vh,3rem)]">
      <div className="mb-[clamp(3rem,6vw,6rem)] flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="titulo max-w-[13ch] text-[clamp(2.52rem,5.92vw,6.4rem)]"><Frase>Três portas para trabalhar comigo.</Frase></h2>
        <p className="max-w-[30ch] text-lg leading-relaxed text-papel/80">Cada uma resolve um pedaço da conversa. Tem projeto que entra por uma e sai pela outra.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-[5vw]">{frentes.map((f, i) => (
        <Flutua key={f.id} forca={[70, 10, 110][i]} className={["", "lg:mt-[9vw]", "lg:mt-[3vw]"][i]}><Porta {...f} /></Flutua>
      ))}</div>
      </div>
    </section>
  );
}
