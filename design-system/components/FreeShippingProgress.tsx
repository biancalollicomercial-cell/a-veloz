"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Truck } from "lucide-react";
import { Mascot } from "./Brand";
import { SpeedStripes } from "./SpeedStripes";
import { cn, ease, formatBRL } from "./utils";

/**
 * Barra de frete grátis. Quando completa, os riscos de velocidade entram correndo
 * e o guepardo faz joinha: o momento memorável do carrinho.
 */
export function FreeShippingProgress({ subtotal, threshold, className }: { subtotal: number; threshold: number; className?: string }) {
  const reduce = useReducedMotion();
  const pct = Math.min(1, subtotal / threshold);
  const reached = pct >= 1;
  const missing = Math.max(0, threshold - subtotal);
  return (
    <div className={cn("relative overflow-hidden rounded-md p-4 transition-colors duration-300", reached ? "bg-status-success-tint" : "bg-surface-sunken", className)}>
      <div className="flex min-h-11 items-center gap-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {reached ? (
            <motion.div key="m" initial={reduce ? false : { scale: 0.4, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 420, damping: 22 }}>
              <Mascot pose="guepardo-de-bone-vermelho-fazendo-joinha" size={48} />
            </motion.div>
          ) : (
            <motion.div key="t" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex size-11 items-center justify-center rounded-pill bg-surface-base">
              <Truck className="size-5 text-text-primary" aria-hidden />
            </motion.div>
          )}
        </AnimatePresence>
        <p className="flex-1 text-[15px] leading-5" aria-live="polite">
          {reached ? (
            <span className="font-extrabold text-text-success">Frete grátis garantido.</span>
          ) : (
            <>
              Faltam <strong className="font-extrabold">{formatBRL(missing)}</strong> para o frete grátis.
            </>
          )}
        </p>
        {reached && <SpeedStripes animate size={30} />}
      </div>
      <div
        className="mt-3 h-2 overflow-hidden rounded-pill bg-surface-base"
        role="progressbar"
        aria-label="Progresso para o frete grátis"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct * 100)}
      >
        <motion.div
          className={cn("h-full rounded-pill", reached ? "bg-status-success" : "bg-brand-red")}
          initial={false}
          animate={{ width: `${pct * 100}%` }}
          transition={{ duration: reduce ? 0 : 0.5, ease }}
        />
      </div>
      <p className="mt-2 text-caption text-text-secondary">Frete grátis a partir de {formatBRL(threshold)}.</p>
    </div>
  );
}
