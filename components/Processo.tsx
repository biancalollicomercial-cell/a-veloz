"use client";
import { useState } from "react";
import { processo } from "@/lib/conteudo";

export function Processo() {
  const [ativo, setAtivo] = useState(1);
  return (
    <section id="o-que-desenvolver" className="bg-tinta py-[clamp(6rem,14vh,10rem)] text-papel">
      <div className="margem grid gap-y-12 lg:grid-cols-12 lg:gap-x-[4vw]">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="titulo max-w-[12ch] text-[clamp(3rem,5vw,5.4rem)]">Onde dói no seu comercial?</h2>
            <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-papel/80">Tudo isso pode ser desenvolvido. Escolha uma etapa e veja o que eu costumo dizer sobre ela.</p>
            <div className="sticky top-20 mt-10 hidden min-h-56 bg-magenta p-7 text-tinta lg:block" aria-live="polite">
              <p key={ativo} className="titulo text-[clamp(1.9rem,2.5vw,2.7rem)] leading-[1.02] [animation:acender_.5s_ease-out]">{processo[ativo].fala}</p>
            </div>
          </div>
        </div>
        <ul className="lg:col-span-8">
          {processo.map((e, i) => {
            const on = ativo === i;
            return (
              <li key={e.nome}>
                <button type="button" aria-pressed={on} onClick={() => setAtivo(i)} onPointerEnter={(ev) => ev.pointerType === "mouse" && setAtivo(i)} onFocus={() => setAtivo(i)}
                  className={`titulo block w-full py-2 text-left text-[clamp(2.05rem,4.35vw,4.7rem)] transition-[color,font-stretch] duration-500 ease-porta lg:whitespace-nowrap ${on ? "text-magenta lg:[font-stretch:78%]" : "text-papel/75"}`}>
                  {e.nome}
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-porta lg:hidden ${on ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden text-lg leading-snug"><span className="block bg-magenta p-5 font-medium text-tinta">{e.fala}</span></p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
