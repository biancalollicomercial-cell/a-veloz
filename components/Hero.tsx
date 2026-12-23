"use client";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type PointerEvent } from "react";
import { Foto } from "./Foto";

/**
 * A porta em arco abre e a Bianca está nela. Ao rolar, a luz do vão cresce até
 * tomar a tela e o visitante "entra" na próxima seção.
 */
export function Hero() {
  const trilho = useRef<HTMLElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trilho, offset: ["start start", "end end"] });
  const entrada = useTransform(scrollYProgress, [0.1, 0.92], parado ? [0, 0] : [0, 1]);
  const escala = useTransform(scrollYProgress, [0.1, 0.8], parado ? [1, 1] : [1, 1.35]);
  const some = useTransform(scrollYProgress, [0.5, 0.78], parado ? [1, 1] : [1, 0]);
  const folhaSome = useTransform(scrollYProgress, [0.08, 0.25], parado ? [1, 1] : [1, 0]);

  // O mouse mexe de leve na profundidade da cena.
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 14 });
  const elaX = useTransform(mx, (v) => v * 26);
  const elaY = useTransform(my, (v) => v * 8);
  const nomeX = useTransform(mx, (v) => v * -18);
  const mexer = (e: PointerEvent) => {
    if (parado || e.pointerType !== "mouse") return;
    mx.set((e.clientX / innerWidth) * 2 - 1);
    my.set((e.clientY / innerHeight) * 2 - 1);
  };

  return (
    <section ref={trilho} id="inicio" onPointerMove={mexer} className="hero hero-trilho relative h-[210svh] bg-tinta text-papel">
      <div className="sticky top-0 h-svh min-h-[40rem] overflow-hidden">
        <div className="margem relative z-10 flex h-full flex-col pt-[5rem] lg:w-[66vw] lg:justify-center lg:gap-[4svh] lg:pb-[4svh] lg:pt-16">
          <motion.h1 style={{ x: nomeX }}>
            <span className="sr-only">Diva da Prospecção</span>
            <span aria-hidden className="letreiro text-[length:var(--letra)]">
              {[..."Diva"].map((l, i) => <span key={i} className="hero-letra inline-block" style={{ animationDelay: `${0.25 + i * 0.09}s` }}>{l}</span>)}
            </span>
            <span aria-hidden className="letreiro hero-letra text-[length:calc(var(--letra)*0.335)]" style={{ animationDelay: "0.7s" }}>da Prospecção</span>
          </motion.h1>

          <div className="mt-5 flex w-[45vw] flex-col gap-4 lg:mt-0 lg:w-auto lg:max-w-[44rem] lg:gap-5">
            <p className="text-lg font-semibold tracking-tight lg:text-2xl">Bianca Lolli</p>
            <p className="hero-frase titulo text-[clamp(1.3rem,5.6vw,2.2rem)] lg:text-[clamp(1.8rem,2.6vw,3rem)]">
              Vendas não acontecem por acaso. Elas precisam de estratégia, preparo e execução.
            </p>
            <p className="hero-apoio hidden max-w-[34rem] text-pretty text-lg leading-relaxed text-papel/80 lg:block">
              Desenvolvimento comercial, formação de equipes e experiências que transformam a maneira de vender, liderar e construir resultados.
            </p>
            <div className="flex flex-col items-start gap-3 lg:flex-row lg:pt-1">
              <a href="#atuacao" className="acao" data-tom="magenta">Conheça meu trabalho</a>
              <a href="#contato" className="acao" data-tom="linha">Vamos conversar</a>
            </div>
          </div>
          <p className="absolute inset-x-[clamp(1.25rem,4.5vw,5rem)] bottom-3 z-20 text-pretty text-[0.9rem] leading-snug text-papel/85 lg:hidden">
            Desenvolvimento comercial, formação de equipes e experiências que transformam a maneira de vender, liderar e construir resultados.
          </p>
        </div>

        <motion.div aria-hidden style={{ opacity: folhaSome }} className="hero-chao absolute hidden bg-magenta/35 lg:block" />
        <motion.div aria-hidden className="hero-luz absolute inset-0 z-20 bg-magenta" style={{ "--p": entrada } as never} />

        <div className="hero-porta pointer-events-none absolute z-30">
          <motion.div style={{ scale: escala, opacity: some, x: elaX, y: elaY }} className="absolute inset-x-0 bottom-[-3%] top-[9%] flex origin-bottom justify-center">
            <Foto nome="corpo-recorte" prioridade sizes="(min-width: 1024px) 34vh, 45vw" className="h-full w-auto max-w-none"
              alt="Bianca Lolli sorrindo, de óculos e roupa preta, parada em uma porta aberta" />
          </motion.div>
          <motion.div aria-hidden style={{ opacity: folhaSome }} className="vao absolute inset-0">
            <div className="hero-folha folha arco absolute inset-0 flex flex-col gap-[4%] bg-papel p-[9%] text-tinta">
              <span className="almofada arco flex-[3]" /><span className="almofada flex-[2] rounded-[1.5rem]" />
              <span className="absolute left-[4%] top-[57%] size-[6%] min-h-3 min-w-3 rounded-full bg-magenta" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
