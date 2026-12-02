"use client";
import { AnimatePresence, motion } from "framer-motion";
import { LoaderCircle, LocateOff } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal, cn, ease, formatBRL, useToast } from "@ds/components";
import { useEntregador } from "../store";

export const money = (n: number) => formatBRL(n);
export const km = (n: number) => `${n.toLocaleString("pt-BR")} km`;
export const mins = (n: number) => (n >= 60 ? `${Math.floor(n / 60)} h ${String(n % 60).padStart(2, "0")}` : `${n} min`);

/** Grupo de linhas com título, igual ao do app do cliente. */
export function Group({ title, children, delay = 0, className }: { title: string; children: ReactNode; delay?: number; className?: string }) {
  return (
    <Reveal delay={delay}>
      <section className={cn("mt-6", className)} aria-label={title}>
        <h2 className="px-4 text-[17px] font-extrabold">{title}</h2>
        <div className="mx-4 mt-2 divide-y divide-border-divider overflow-hidden rounded-md ring-1 ring-inset ring-border-divider">{children}</div>
      </section>
    </Reveal>
  );
}

/** Linha de dado (rótulo à esquerda, valor à direita). */
export function InfoRow({ label, value, strong }: { label: string; value: ReactNode; strong?: boolean }) {
  return (
    <div className="flex min-h-[52px] items-center justify-between gap-3 px-4 py-2">
      <span className="text-body text-text-secondary">{label}</span>
      <span className={cn("text-right text-body", strong && "font-extrabold")}>{value}</span>
    </div>
  );
}

/** Número grande com rótulo, para resumos (paradas, km, minutos). */
export function Stat({ label, value, tone = "plain" }: { label: string; value: ReactNode; tone?: "plain" | "onBrand" }) {
  return (
    <div className={cn("flex-1 rounded-md px-3 py-2.5", tone === "onBrand" ? "bg-white/12" : "bg-surface-sunken")}>
      <p className={cn("text-[13px] font-bold leading-4", tone === "onBrand" ? "text-white/80" : "text-text-secondary")}>{label}</p>
      <p className="mt-0.5 font-display-italic text-[22px] font-black leading-7">{value}</p>
    </div>
  );
}

/**
 * Aviso fixo de conexão, acima da barra de abas, em qualquer aba.
 * Sem GPS a loja perde a posição da rota inteira, então o aviso não fica escondido no Perfil.
 */
export function ConnStrip() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const show = state.logged && state.conn !== "ok";
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key={state.conn}
          role="status"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          transition={{ duration: 0.28, ease }}
          className={cn("mx-3 mb-2 flex items-center gap-3 rounded-md px-3 py-2.5 shadow-2", state.conn === "gps" ? "bg-brand-graphite text-white" : "bg-brand-yellow text-brand-graphite")}
        >
          {state.conn === "gps" ? <LocateOff className="size-5 shrink-0 text-brand-yellow" aria-hidden /> : <LoaderCircle className="size-5 shrink-0 animate-spin" aria-hidden />}
          <p className="min-w-0 flex-1 text-[15px] font-bold leading-5">
            {state.conn === "gps" ? "GPS desligado. A loja não vê sua posição." : "Reconectando… a loja pode demorar a ver suas atualizações."}
          </p>
          {state.conn === "gps" && (
            <button
              type="button"
              onClick={() => {
                dispatch({ type: "patch", patch: { conn: "ok" } });
                toast({ message: "GPS ligado. A loja volta a ver a rota.", duration: 2400 });
              }}
              className="h-10 shrink-0 rounded-sm bg-brand-yellow px-3 text-[15px] font-extrabold text-brand-graphite"
            >
              Ativar
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Nota de protótipo: aparece onde o teste precisa de um dado que, na vida real, viria do cliente. */
export function ProtoNote({ children }: { children: ReactNode }) {
  return <p className="rounded-sm border border-dashed border-border-field px-3 py-2 text-[13px] leading-[18px] text-text-secondary">{children}</p>;
}
