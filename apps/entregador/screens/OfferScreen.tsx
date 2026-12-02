"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Banknote, Clock, MapPin, Route as RouteIcon, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { MotoRider, SpeedStripes, StripeField, cn, ease, useToast } from "@ds/components";
import { cashCount, type Route } from "../data";
import { useEntregador } from "../store";
import { km, mins, money } from "./shared";

const TOTAL = 30;

/**
 * 3. Nova rota! Tela cheia por cima de qualquer aba.
 * Ganho e Aceitar ficam grandes e perto do polegar; nos últimos 10 segundos o relógio vira amarelo e pulsa.
 */
export function OfferScreen({ route }: { route: Route }) {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const reduce = useReducedMotion();
  const [left, setLeft] = useState(state.offerStart);
  const urgent = left <= 10;
  const cash = cashCount(route);

  useEffect(() => {
    if (left <= 0) {
      dispatch({ type: "patch", patch: { offer: null } });
      toast({ message: "O tempo acabou. A rota foi oferecida a outro entregador.", duration: 3200 });
      return;
    }
    const id = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [left, dispatch, toast]);

  const accept = () => {
    const busy = !!state.route;
    dispatch({ type: "accept", route: route });
    toast({ message: busy ? `Rota ${route.id} aceita. Ela começa quando você terminar a atual.` : `Rota ${route.id} aceita. Primeiro, coletar na loja.`, duration: 3000 });
  };
  const refuse = () => {
    dispatch({ type: "patch", patch: { offer: null } });
    toast({ message: "Rota recusada.", duration: 2000 });
  };

  return (
    <div role="alertdialog" aria-modal="true" aria-labelledby="offer-title" className={cn("relative flex h-full flex-col overflow-hidden text-white transition-colors duration-500", urgent ? "bg-brand-wine" : "bg-brand-red")}>
      <StripeField />

      {/* relógio */}
      <div className="relative px-5 pt-[calc(var(--top-inset)+4px)]">
        <motion.div
          animate={urgent && !reduce ? { scale: [1, 1.03, 1] } : { scale: 1 }}
          transition={{ duration: 0.8, repeat: urgent ? Infinity : 0 }}
          className={cn("flex items-center gap-3 rounded-md px-4 py-3", urgent ? "bg-brand-yellow text-brand-graphite" : "bg-white/15")}
          role="timer"
          aria-live={urgent ? "assertive" : "off"}
          aria-label={`${left} segundos para responder`}
        >
          <Timer className="size-6 shrink-0" aria-hidden />
          <span className="flex-1 text-[17px] font-extrabold">{urgent ? "Últimos segundos" : "Responda em"}</span>
          <span className="font-display-italic text-[28px] font-black tabular-nums leading-8">{left} s</span>
        </motion.div>
        <div className="mt-2 h-2 overflow-hidden rounded-pill bg-white/20" aria-hidden>
          <motion.div
            className={cn("h-full rounded-pill", urgent ? "bg-brand-yellow" : "bg-white")}
            initial={{ width: `${(state.offerStart / TOTAL) * 100}%` }}
            animate={{ width: "0%" }}
            transition={{ duration: state.offerStart, ease: "linear" }}
          />
        </div>
      </div>

      {/* oferta */}
      <div className="relative flex flex-1 flex-col px-5 pt-5">
        <motion.h1 id="offer-title" initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.4, ease }} className="flex items-center gap-2 font-display-italic text-[36px] font-black leading-10">
          Nova rota!
          <SpeedStripes size={32} animate />
        </motion.h1>
        <p className="mt-1 text-[17px] text-white/85">Rota {route.id} · ganho estimado</p>
        <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 16, delay: 0.1 }} className="origin-left font-display-italic text-[64px] font-black leading-[68px] text-brand-yellow">
          {money(route.earnings)}
        </motion.p>

        <motion.div initial={{ x: 240 }} animate={{ x: 0 }} transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.2 }} className="absolute right-3 top-6" aria-hidden>
          <MotoRider size={96} />
        </motion.div>

        <dl className="mt-4 grid grid-cols-3 gap-2">
          {[
            ["Paradas", String(route.stops.length)],
            ["Distância", km(route.km)],
            ["Tempo", mins(route.minutes)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-md bg-white/12 px-3 py-2.5">
              <dt className="text-[13px] font-bold text-white/80">{k}</dt>
              <dd className="font-display-italic text-[22px] font-black leading-7">{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-3 flex flex-col gap-2 text-[17px] leading-6">
          <li className="flex gap-2.5">
            <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden />
            {route.districts.join(", ")}
          </li>
          <li className="flex gap-2.5">
            <Banknote className="mt-0.5 size-5 shrink-0" aria-hidden />
            {cash ? `Cobrança na porta em ${cash} ${cash === 1 ? "parada" : "paradas"}` : "Sem cobrança na porta"}
          </li>
          <li className="flex gap-2.5">
            <Clock className="mt-0.5 size-5 shrink-0" aria-hidden />
            Primeiro prazo às {route.firstDeadline}
          </li>
          <li className="flex gap-2.5">
            <RouteIcon className="mt-0.5 size-5 shrink-0" aria-hidden />
            Saída da loja Vila Aurora
          </li>
        </ul>

        {/* ações ao alcance do polegar */}
        <div className="mt-auto flex flex-col gap-2 pb-[calc(var(--bottom-inset)+8px)] pt-4">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={accept}
            className="h-16 rounded-md bg-white text-[20px] font-extrabold text-brand-red shadow-2 active:bg-surface-sunken"
          >
            Aceitar rota
          </motion.button>
          <button type="button" onClick={refuse} className="h-[52px] rounded-md text-[17px] font-bold text-white ring-[1.5px] ring-inset ring-white/80 active:bg-white/10">
            Recusar
          </button>
        </div>
      </div>
    </div>
  );
}
