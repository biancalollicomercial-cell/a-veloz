"use client";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { SpeedStripes } from "./SpeedStripes";
import { cn, ease } from "./utils";

/** Aparece subindo quando entra na tela. Use `delay` para escalonar itens de uma lista. */
export function Reveal({ children, delay = 0, className, y = 16 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Balanço leve, para o guepardo parecer vivo. */
export function Float({ children, className, amount = 6, duration = 3.2 }: { children: ReactNode; className?: string; amount?: number; duration?: number }) {
  return (
    <motion.div className={className} animate={{ y: [0, -amount, 0], rotate: [0, -1.5, 0] }} transition={{ duration, repeat: Infinity, ease: "easeInOut" }}>
      {children}
    </motion.div>
  );
}

/** Faixa que corre na horizontal sem parar. A cópia de repetição é escondida dos leitores de tela. */
export function Marquee({ children, speed = 40, className }: { children: ReactNode; speed?: number; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    if (ref.current) setW(ref.current.scrollWidth);
  }, [children]);
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        className="flex w-max"
        animate={reduce || !w ? { x: 0 } : { x: [0, -w] }}
        transition={{ duration: w / speed, repeat: Infinity, ease: "linear" }}
      >
        <div ref={ref} className="flex shrink-0">{children}</div>
        <div aria-hidden className="flex shrink-0">{children}</div>
      </motion.div>
    </div>
  );
}

/** Rajada de riscos amarelos saindo de um ponto: comemora uma ação (adicionou, pagou). */
export function SpeedBurst({ trigger, className, count = 8, radius = 70, onMount = false }: { trigger: unknown; className?: string; count?: number; radius?: number; onMount?: boolean }) {
  const reduce = useReducedMotion();
  const first = useRef(true);
  const [key, setKey] = useState(onMount ? 1 : 0);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setKey((k) => k + 1);
  }, [trigger]);
  if (reduce || key === 0) return null;
  return (
    <span key={key} aria-hidden className={cn("pointer-events-none absolute left-1/2 top-1/2 size-0", className)}>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2;
        return (
          <motion.span
            key={i}
            className="absolute h-[3px] w-3.5 rounded-pill bg-brand-yellow"
            style={{ rotate: `${(a * 180) / Math.PI}deg`, transformOrigin: "left center" }}
            initial={{ x: 0, y: 0, opacity: 1, scaleX: 0.4 }}
            animate={{ x: Math.cos(a) * radius, y: Math.sin(a) * radius, opacity: 0, scaleX: 1.4 }}
            transition={{ duration: 0.6, ease }}
          />
        );
      })}
    </span>
  );
}

/** Fundo de marca: riscos grandes e translúcidos deslizando devagar. Só decoração. */
export function StripeField({ className, tone = "onRed" }: { className?: string; tone?: "onRed" | "onCream" }) {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className={cn("absolute h-[220%] w-10 -skew-x-[18deg] rounded-pill", tone === "onRed" ? "bg-white/[0.07]" : "bg-brand-yellow/20")}
          style={{ top: "-60%", right: `${8 + i * 18}%` }}
          animate={reduce ? undefined : { x: [0, -26, 0] }}
          transition={{ duration: 6 + i * 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

export type PromoSlide = { id: string; label: string; content: ReactNode; className?: string };

/**
 * Carrossel de promoções que passa sozinho.
 * Para ao tocar, ao focar e pelo botão de pausa (regra de acessibilidade para movimento automático).
 * Com "reduzir movimento", não passa sozinho.
 */
export function PromoCarousel({ slides, interval = 4500, className }: { slides: PromoSlide[]; interval?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const running = !paused && !hold && !reduce;
  const go = useCallback((n: number, d: number) => {
    setDir(d);
    setI((n + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(() => go(i + 1, 1), interval);
    return () => clearTimeout(id);
  }, [i, running, interval, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    setHold(false);
    if (info.offset.x < -50 || info.velocity.x < -400) go(i + 1, 1);
    else if (info.offset.x > 50 || info.velocity.x > 400) go(i - 1, -1);
  };
  const s = slides[i];

  return (
    <section
      aria-roledescription="carrossel"
      aria-label="Promoções"
      className={cn("relative", className)}
      onFocusCapture={() => setHold(true)}
      onBlurCapture={() => setHold(false)}
    >
      <div className="relative h-[188px] overflow-hidden rounded-lg">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={s.id}
            custom={dir}
            role="group"
            aria-roledescription="promoção"
            aria-label={`${i + 1} de ${slides.length}: ${s.label}`}
            className={cn("absolute inset-0 touch-pan-y", s.className)}
            variants={{
              enter: (d: number) => ({ x: d > 0 ? "100%" : "-100%", opacity: 1 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? "-35%" : "35%", opacity: 0.4 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.5}
            onDragStart={() => setHold(true)}
            onDragEnd={onDragEnd}
          >
            {s.content}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 px-1">
        {slides.map((x, n) => (
          <button key={x.id} type="button" onClick={() => go(n, n > i ? 1 : -1)} aria-label={`Ver promoção ${n + 1}: ${x.label}`} aria-current={n === i || undefined} className="flex h-6 flex-1 items-center">
            <span className="relative h-[4px] w-full overflow-hidden rounded-pill bg-border-divider">
              {n < i && <span className="absolute inset-0 bg-brand-red" />}
              {n === i && (
                <motion.span
                  key={`${i}-${running}`}
                  className="absolute inset-y-0 left-0 bg-brand-red"
                  initial={{ width: running ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: running ? interval / 1000 : 0, ease: "linear" }}
                />
              )}
            </span>
          </button>
        ))}
        <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Continuar promoções" : "Pausar promoções"} className="-mr-2 flex size-9 shrink-0 items-center justify-center rounded-pill text-text-secondary active:bg-surface-sunken">
          {paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}
        </button>
      </div>
    </section>
  );
}

/** Cabeçalho vermelho de marca para as abas: título em Exo itálico branco, riscos e fundo animado. */
export function BrandHeader({ title, aside, children, className }: { title: string; aside?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <header className={cn("relative overflow-hidden bg-brand-red px-4 pb-4 pt-[var(--top-inset)] text-text-on-brand", className)}>
      <StripeField />
      <div className="relative flex items-end justify-between gap-3 pt-2">
        <motion.h1 initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }} className="flex items-center gap-2 font-display-italic text-[34px] font-black leading-10">
          {title}
          <SpeedStripes size={30} animate />
        </motion.h1>
        {aside}
      </div>
      {children && <div className="relative mt-3">{children}</div>}
    </header>
  );
}

/** Contagem regressiva das ofertas (dias, horas, minutos, segundos). */
export function Countdown({ seconds, className }: { seconds: number; className?: string }) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const d = Math.floor(left / 86400);
  const h = Math.floor((left % 86400) / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  const cell = (v: number, u: string) => (
    <span className="inline-flex items-baseline gap-0.5">
      <span className="inline-block min-w-[2ch] rounded-[6px] bg-brand-graphite px-1 py-0.5 text-center font-display-italic text-[14px] font-black leading-4 text-white tabular-nums">{String(v).padStart(2, "0")}</span>
      <span className="text-[12px] font-bold text-text-secondary">{u}</span>
    </span>
  );
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)} role="timer" aria-label={`Termina em ${d} dias, ${h} horas e ${m} minutos`}>
      {cell(d, "d")}
      {cell(h, "h")}
      {cell(m, "m")}
      {cell(s, "s")}
    </span>
  );
}

/** Conta de um valor até outro (para totais e economia). */
export function CountUp({ value, format }: { value: number; format: (n: number) => string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    if (reduce) {
      setShown(value);
      return;
    }
    const from = prev.current;
    prev.current = value;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 450);
      const e = 1 - Math.pow(1 - k, 3);
      setShown(from + (value - from) * e);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, reduce]);
  return <>{format(shown)}</>;
}

export const stagger = (i: number, step = 0.05) => Math.min(i * step, 0.4);

/** Conta quantas vezes um número subiu. Bom para disparar uma comemoração só ao adicionar. */
export function useRises(value: number) {
  const prev = useRef(value);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (value > prev.current) setN((x) => x + 1);
    prev.current = value;
  }, [value]);
  return n;
}
