"use client";
import { motion } from "framer-motion";
import { Logo, SpeedStripes, ease } from "@ds/components";

/** Abertura: logo, nome e slogan no vermelho da marca, com os riscos pulsando enquanto carrega. */
export function SplashScreen() {
  return (
    <div className="absolute inset-0 z-[90] flex flex-col items-center justify-center bg-brand-red px-10 text-center text-text-on-brand" role="status" aria-label="Carregando o app">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="flex flex-col items-center">
        <Logo variant="branca" width={220} />
        <h1 className="mt-6 font-display-italic text-[26px] font-black leading-7">Supermercado Aveloz</h1>
        <p className="mt-2 text-body font-semibold">Entrega rápida na sua porta</p>
      </motion.div>
      <div className="absolute inset-x-0 bottom-[calc(var(--bottom-inset)+40px)] flex flex-col items-center gap-3">
        <motion.div animate={{ x: [0, 6, 0], opacity: [1, 0.55, 1] }} transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}>
          <SpeedStripes size={44} />
        </motion.div>
        <span className="text-caption font-semibold">Carregando</span>
      </div>
    </div>
  );
}
