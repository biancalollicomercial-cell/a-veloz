"use client";
import { useState } from "react";
import { Curva, Frase } from "./Movimento";
import { processo } from "@/lib/conteudo";

export function Processo() {
  const [ativo, setAtivo] = useState(1);
  return (
    <section id="o-que-desenvolver" className="bg-tinta pb-[clamp(4rem,10vh,8rem)] text-papel">
      <Curva de="magenta" />
      <div className="margem grid gap-y-12 lg:grid-cols-12 lg:gap-x-[4vw]">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="titulo max-w-[12ch] text-[clamp(2.52rem,4vw,4.32rem)]"><Frase>Onde dói no seu comercial?</Frase></h2>
            <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-papel/80">Tudo isso pode ser desenvolvido. Escolha uma etapa e veja o que eu costumo dizer sobre ela.</p>
            <div className="mt-10 hidden text-tinta lg:block" aria-live="polite">
              <p key={ativo} className="balao titulo flex min-h-60 items-center rounded-[3rem] rounded-tr-none bg-magenta p-9 text-[clamp(1.6rem,2vw,2.16rem)] leading-[1.02]">{processo[ativo].fala}</p>
            </div>
          </div>
        </div>
        <ul className="lg:col-span-8">
          {processo.map((e, i) => {
            const on = ativo === i;
            return (
              <li key={e.nome}>
                <button type="button" aria-pressed={on} onClick={() => setAtivo(i)} onPointerEnter={(ev) => ev.pointerType === "mouse" && setAtivo(i)} onFocus={() => setAtivo(i)}
                  className={`titulo block w-full py-2 text-left text-[clamp(1.72rem,3.48vw,3.76rem)] origin-left transition-[color,transform] duration-500 ease-porta lg:whitespace-nowrap ${on ? "text-magenta lg:translate-x-6" : "text-papel/75"}`}>
                  {e.nome}
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-porta lg:hidden ${on ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden text-lg leading-snug"><span className="block rounded-[1.75rem] rounded-tl-none bg-magenta p-5 font-medium text-tinta">{e.fala}</span></p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
