"use client";
import type { Interesse } from "@/lib/conteudo";

/** Leva ao formulário já com a frente escolhida. */
export function CtaFrente({ interesse, children, className, tom = "magenta" }: { interesse: Interesse; children: string; className?: string; tom?: "magenta" | "tinta" }) {
  return (
    <div className={className}>
      <a href="#contato" className="acao text-lg" data-tom={tom} onClick={() => window.dispatchEvent(new CustomEvent("interesse", { detail: interesse }))}>{children}</a>
    </div>
  );
}
