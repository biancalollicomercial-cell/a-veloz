"use client";
import { useState } from "react";
import { servicosEstrategia } from "@/lib/conteudo";
import { Abre, Surge } from "./Movimento";
import { CtaFrente } from "./CtaFrente";
import { Foto } from "./Foto";

export function Estrategia() {
  const [aberto, setAberto] = useState(0);
  return (
    <section id="estrategia" className="overflow-clip bg-papel pt-[clamp(5rem,12vh,9rem)]">
      <div className="margem">
        <h3 className="letreiro text-[17.8vw]"><Abre ate={80}>Estratégia</Abre></h3>
        <Surge className="mt-[clamp(3rem,6vw,5.5rem)] ">
          <p className="titulo max-w-[30ch] text-[clamp(1.9rem,3.2vw,3.4rem)] [font-weight:600]">Se cada pessoa do time descreve o seu processo de um jeito, a gente começa por aqui.</p>
        </Surge>
      </div>
      <div className="mt-[clamp(3rem,6vw,6rem)] grid lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Foto nome="mesa" sizes="(min-width: 1024px) 42vw, 100vw" alt="Bianca Lolli conversando com uma cliente em uma mesa de reunião" className="aspect-[4/5] h-full w-full object-cover object-[20%_30%] grayscale lg:sticky lg:top-0 lg:h-svh" />
        </div>
        <div className="margem flex flex-col justify-center py-14 lg:col-span-7 lg:min-h-svh lg:pl-[5vw]">
          {servicosEstrategia.map((s, i) => {
            const on = aberto === i;
            return (
              <div key={s.nome} className="border-t-2 border-tinta last:border-b-2">
                <h4>
                  <button type="button" aria-expanded={on} aria-controls={`servico-${i}`} onClick={() => setAberto(on ? -1 : i)}
                    className="titulo flex w-full items-center justify-between gap-6 py-6 text-left text-[clamp(2rem,4vw,4.2rem)] transition-[padding] duration-500 ease-porta hover:pl-3">
                    {s.nome}
                    <span aria-hidden className="block h-9 w-6 shrink-0 bg-magenta [perspective:90px]">
                      <span className={`block h-full w-full origin-left bg-tinta transition-transform duration-700 ease-porta ${on ? "[transform:rotateY(-72deg)]" : ""}`} />
                    </span>
                  </button>
                </h4>
                <div id={`servico-${i}`} className={`grid transition-[grid-template-rows] duration-600 ease-porta ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className={`overflow-hidden ${on ? "" : "invisible"} transition-[visibility] duration-600`}>
                    <div className="max-w-[56ch] space-y-4 pb-9 text-lg leading-relaxed">
                      <p>{s.texto}</p>
                      <p className="font-semibold">{s.detalhe}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          <CtaFrente interesse="Estratégia" className="mt-12">Quero organizar meu comercial</CtaFrente>
        </div>
      </div>
    </section>
  );
}
