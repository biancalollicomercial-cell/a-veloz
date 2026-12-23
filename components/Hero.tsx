"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Foto } from "./Foto";

/**
 * A porta abre e a Bianca está nela. Ao rolar, a luz do vão cresce até
 * tomar a tela e o visitante "entra" na próxima seção.
 */
export function Hero() {
  const trilho = useRef<HTMLElement>(null);
  const parado = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: trilho, offset: ["start start", "end end"] });
  const entrada = useTransform(scrollYProgress, [0.12, 0.92], parado ? [0, 0] : [0, 1]);
  const escala = useTransform(scrollYProgress, [0.12, 0.8], parado ? [1, 1] : [1, 1.35]);
  const some = useTransform(scrollYProgress, [0.5, 0.78], parado ? [1, 1] : [1, 0]);
  const folhaSome = useTransform(scrollYProgress, [0.08, 0.25], parado ? [1, 1] : [1, 0]);

  return (
    <section ref={trilho} id="inicio" className="hero hero-trilho relative h-[210svh] bg-tinta text-papel">
      <div className="sticky top-0 h-svh min-h-[40rem] overflow-hidden">
        <div className="margem relative z-10 flex h-full flex-col pt-[5.5rem] lg:w-[62vw] lg:justify-center lg:gap-[4.5svh] lg:pb-[5svh] lg:pt-20">
          <h1>
            <span className="letreiro text-[length:var(--letra)]"><span className="hero-diva inline-block">Diva</span></span>
            <span className="letreiro mt-[0.14em] text-[length:var(--letra)] [font-stretch:50%]">da Prospecção</span>
            <span className="mt-[1.7em] block text-lg font-semibold tracking-tight lg:mt-[1.8em] lg:text-2xl">Bianca Lolli</span>
          </h1>

          <div className="mt-4 flex w-[46vw] flex-col gap-4 lg:gap-5 lg:mt-0 lg:w-auto lg:max-w-[46rem]">
            <p className="hero-frase titulo text-[clamp(1.55rem,7vw,2.6rem)] lg:text-[clamp(2.2rem,3.3vw,3.6rem)]">
              Vendas não acontecem por acaso. Elas precisam de estratégia, preparo e execução.
            </p>
            <p className="hero-apoio hidden max-w-[34rem] text-pretty text-lg leading-relaxed text-papel/80 lg:block">
              Desenvolvimento comercial, formação de equipes e experiências que transformam a maneira de vender, liderar e construir resultados.
            </p>
            <div className="flex flex-col items-start gap-3 lg:flex-row lg:pt-2">
              <a href="#atuacao" className="acao" data-tom="magenta">Conheça meu trabalho</a>
              <a href="#contato" className="acao" data-tom="linha">Vamos conversar</a>
            </div>
          </div>
          <p className="absolute inset-x-[clamp(1.25rem,4.5vw,5rem)] bottom-3 z-20 text-pretty text-[0.9rem] leading-snug text-papel/85 lg:hidden">
            Desenvolvimento comercial, formação de equipes e experiências que transformam a maneira de vender, liderar e construir resultados.
          </p>
        </div>

        <motion.div aria-hidden style={{ opacity: folhaSome }} className="hero-chao absolute bottom-0 hidden bg-magenta/35 lg:block" />
        <motion.div aria-hidden className="hero-luz absolute inset-0 z-20 bg-magenta" style={{ "--p": entrada } as never} />

        <div className="hero-porta pointer-events-none absolute z-30">
          <motion.div style={{ scale: escala, opacity: some }} className="absolute inset-x-0 bottom-[-3%] top-[7%] flex origin-bottom justify-center">
            <Foto nome="corpo-recorte" prioridade sizes="(min-width: 1024px) 34vh, 45vw" className="h-full w-auto max-w-none"
              alt="Bianca Lolli sorrindo, de óculos e roupa preta, parada em uma porta aberta" />
          </motion.div>
          <motion.div aria-hidden style={{ opacity: folhaSome }} className="vao absolute inset-0">
            <div className="hero-folha folha absolute inset-0 flex flex-col gap-[4%] bg-papel p-[9%] text-tinta">
              <span className="almofada flex-[3]" /><span className="almofada flex-[2]" />
              <span className="absolute left-[5%] top-[52%] size-[6%] min-h-3 min-w-3 rounded-full bg-magenta" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
