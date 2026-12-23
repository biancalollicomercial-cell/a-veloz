"use client";
import { useInView } from "motion/react";
import { useRef } from "react";
import { frentes } from "@/lib/conteudo";

/** Três portas. No mouse, abrem ao passar. No toque, abrem ao chegar na tela. */
function Porta({ id, n, nome, para }: (typeof frentes)[number]) {
  const ref = useRef<HTMLAnchorElement>(null);
  const naTela = useInView(ref, { margin: "-38% 0px -38% 0px" });
  return (
    <a ref={ref} href={`#${id}`} data-tela={naTela} className="vao group relative block aspect-[4/5] sm:aspect-[3/4] lg:aspect-[10/19] lg:max-h-[82svh] lg:w-full">
      <span className="absolute inset-0 flex flex-col justify-between bg-magenta p-6 text-tinta lg:p-8">
        <span className="max-w-[16ch] text-pretty text-xl font-medium leading-snug lg:text-[1.35rem]">{para}</span>
        <span className="titulo text-5xl lg:text-6xl">Entrar</span>
      </span>
      <span className="folha [transform-style:preserve-3d] absolute inset-0 flex flex-col gap-[4%] bg-papel p-5 text-tinta [--dobradica:left] [transform:rotateY(-13deg)] group-hover:[transform:rotateY(-104deg)] group-focus-visible:[transform:rotateY(-104deg)] lg:p-6 [@media(hover:none)]:group-data-[tela=true]:[transform:rotateY(-104deg)]">
        <span aria-hidden className="almofada titulo flex flex-[3] items-start p-[7%] text-[clamp(6rem,11vw,11rem)] leading-[0.8]"><span className="frente">{n}</span></span>
        <span aria-hidden className="absolute right-[2.2%] top-[57%] size-5 rounded-full bg-magenta" />
        <span className="almofada titulo flex flex-[2] items-end p-[7%] text-[clamp(2.6rem,4.4vw,4.6rem)]"><span className="frente">{nome}</span></span>
      </span>
    </a>
  );
}

export function Portas() {
  return (
    <section id="atuacao" className="margem overflow-clip bg-tinta py-[clamp(6rem,14vh,10rem)] text-papel">
      <div className="mb-[clamp(3rem,6vw,6rem)] flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="titulo max-w-[13ch] text-[clamp(3rem,7.4vw,8rem)]">Três portas para trabalhar comigo.</h2>
        <p className="max-w-[30ch] text-lg leading-relaxed text-papel/80">Cada uma resolve um pedaço da conversa. Tem projeto que entra por uma e sai pela outra.</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-3 lg:gap-[5vw]">{frentes.map((f) => <Porta key={f.id} {...f} />)}</div>
    </section>
  );
}
