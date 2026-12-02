"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Logo, Mascot, SpeedStripes, StripeField, ease } from "@ds/components";

/**
 * Abertura: o guepardo entra correndo, deixa os riscos amarelos para trás
 * e o logo aparece com o nome e o slogan.
 */
export function SplashScreen() {
  const reduce = useReducedMotion();
  return (
    <div className="absolute inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-brand-red px-10 text-center text-text-on-brand" role="status" aria-label="Carregando o app">
      <StripeField />
      {/* Rastro: faixas amarelas que atravessam a tela */}
      {!reduce &&
        [0, 1, 2].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute left-0 h-2.5 rounded-pill bg-brand-yellow"
            style={{ top: `${58 + i * 3.2}%`, width: 140 - i * 30 }}
            initial={{ x: -200, opacity: 0 }}
            animate={{ x: [-200, 260, 520], opacity: [0, 1, 0] }}
            transition={{ duration: 0.9, delay: 0.05 + i * 0.07, ease: "easeOut" }}
          />
        ))}
      <motion.div
        aria-hidden
        className="absolute"
        style={{ top: "47%" }}
        initial={reduce ? false : { x: -360 }}
        animate={{ x: [ -360, 0, 0, 420 ] }}
        transition={{ duration: 1.9, times: [0, 0.35, 0.75, 1], ease: "easeInOut" }}
      >
        <Mascot pose="entrega" size={150} />
      </motion.div>
      <motion.div initial={reduce ? false : { opacity: 0, scale: 0.8, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.25 }} className="relative -mt-56 flex flex-col items-center">
        <Logo variant="branca" width={220} />
        <motion.h1 initial={reduce ? false : { opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.4, ease }} className="mt-6 font-display-italic text-[26px] font-black leading-7">
          Supermercado Aveloz
        </motion.h1>
        <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-2 text-body font-semibold">
          Entrega rápida na sua porta
        </motion.p>
      </motion.div>
      <div className="absolute inset-x-0 bottom-[calc(var(--bottom-inset)+40px)] flex flex-col items-center gap-3">
        <motion.div animate={reduce ? undefined : { x: [0, 8, 0], opacity: [1, 0.5, 1] }} transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}>
          <SpeedStripes size={44} />
        </motion.div>
        <span className="text-caption font-semibold">Carregando</span>
      </div>
    </div>
  );
}
