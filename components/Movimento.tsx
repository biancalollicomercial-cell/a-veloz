"use client";
import { MotionConfig, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useId, useRef, type CSSProperties, type ReactNode } from "react";

const mola = { type: "spring", stiffness: 170, damping: 17, mass: 0.9 } as const;

/** Entra na tela subindo e endireitando, uma vez só. */
export function Surge({ children, className, atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div data-surge className={className} initial={{ opacity: 0, y: 70, rotate: 1.6 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.95, delay: atraso, ease: [0.16, 0.9, 0.2, 1] }} style={{ transformOrigin: "left bottom" }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/** Título em que as palavras chegam uma depois da outra. */
export function Frase({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -14% 0px" });
  return (
    <MotionConfig reducedMotion="user">
      <span ref={ref}>
        {children.split(" ").map((w, i) => (
          <span key={i}><motion.span data-surge className="inline-block origin-bottom-left" initial={{ opacity: 0, y: "0.7em", rotate: 9 }}
            animate={visivel ? { opacity: 1, y: 0, rotate: 0 } : undefined} transition={{ ...mola, delay: i * 0.055 }}>{w}</motion.span>{" "}</span>
        ))}
      </span>
    </MotionConfig>
  );
}

/** Palavra gigante: cada letra pula para o lugar e pula de novo com o mouse. */
export function Letreiro({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visivel = useInView(ref, { once: true, margin: "0px 0px -18% 0px" });
  return (
    <MotionConfig reducedMotion="user">
      <span ref={ref} className={`letreiro ${className ?? ""}`}>
        <span className="sr-only">{children}</span>
        {[...children].map((l, i) => (
          <motion.span key={i} aria-hidden data-surge className="inline-block origin-bottom whitespace-pre" initial={{ opacity: 0, y: "55%", rotate: i % 2 ? 16 : -14 }}
            animate={visivel ? { opacity: 1, y: 0, rotate: 0 } : undefined} transition={{ ...mola, delay: i * 0.05 }}
            whileHover={{ y: "-9%", rotate: i % 2 ? 5 : -5, transition: { type: "spring", stiffness: 420, damping: 9 } }}>{l}</motion.span>
        ))}
      </span>
    </MotionConfig>
  );
}

/** A cor da seção anterior escorre em curva sobre a próxima e se acomoda ao rolar. */
export function Curva({ de }: { de: "papel" | "tinta" | "magenta" }) {
  const ref = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], parado ? [0.5, 0.5] : [1.15, 0.12]);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none relative z-10 -mt-px h-[clamp(5rem,20vh,13rem)] overflow-x-clip">
      <motion.div className="absolute -inset-x-[12%] top-0 h-full origin-top" style={{ scaleY, background: `var(--color-${de})`, borderRadius: "0 0 50% 50% / 0 0 100% 100%" }} />
    </div>
  );
}

const caminhos = {
  onda: "M-80 150 C 260 -60, 420 470, 760 300 S 1180 40, 1540 330",
  alca: "M-80 380 C 300 470, 500 420, 550 225 C 600 30, 850 30, 890 225 C 930 430, 1180 390, 1540 110",
};
/** Fita em curva com texto correndo dentro. Corre mais quando a pessoa rola mais rápido. */
export function Fita({ texto, desenho, fita, letra, className }: { texto: string; desenho: keyof typeof caminhos; fita: string; letra: string; className?: string }) {
  const id = useId();
  const caixa = useRef<HTMLDivElement>(null);
  const medida = useRef<SVGTextElement>(null);
  const parado = useReducedMotion();
  const naTela = useInView(caixa, { margin: "20% 0px" });
  const { scrollY } = useScroll();
  const pressa = useSpring(useVelocity(scrollY), { stiffness: 200, damping: 50 });
  const x = useMotionValue(0);
  const passo = useRef(0);
  useAnimationFrame((_, dt) => {
    if (parado || !naTela) return;
    passo.current ||= (medida.current?.getComputedTextLength() ?? 0) / 8;
    if (!passo.current) return;
    const v = pressa.get();
    x.set((x.get() - (Math.min(dt, 50) / 1000) * (90 + Math.min(Math.abs(v) * 0.35, 900))) % passo.current);
  });
  return (
    <div ref={caixa} aria-hidden className={`pointer-events-none overflow-x-clip ${className ?? ""}`}>
      <svg viewBox="0 0 1440 480" className="relative left-1/2 block w-[max(100%,56rem)] -translate-x-1/2 overflow-visible">
        <path id={id} d={caminhos[desenho]} fill="none" stroke={`var(--color-${fita})`} strokeWidth="104" />
        <text ref={medida} dy="19" fill={`var(--color-${letra})`} style={{ font: "italic 700 62px var(--font-titulo)", fontVariationSettings: "'opsz' 22" }}>
          <motion.textPath href={`#${id}`} startOffset={x}>{texto.repeat(8)}</motion.textPath>
        </text>
      </svg>
    </div>
  );
}

/** Desliza em velocidade própria enquanto a página rola. */
export function Flutua({ children, className, forca = 60, style }: { children: ReactNode; className?: string; forca?: number; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parado ? [0, 0] : [forca, -forca]);
  return <div ref={ref} className={className} style={style}><motion.div className="h-full" style={{ y }}>{children}</motion.div></div>;
}
