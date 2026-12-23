"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

const links = [
  ["Manifesto", "#manifesto"], ["Estratégia", "#estrategia"], ["Equipes", "#equipes"], ["Palco", "#palco"],
  ["Como eu trabalho", "#como-trabalho"], ["Sobre a Bianca", "#sobre"], ["Conteúdo", "#conteudo"], ["Contato", "#contato"],
];

export function Topo() {
  const menu = useRef<HTMLDialogElement>(null);
  const [aberto, setAberto] = useState(false);
  const { scrollYProgress } = useScroll();
  // A portinha do menu mostra o quanto da página já passou: fechada no início, escancarada no fim.
  const angulo = useTransform(scrollYProgress, [0, 1], [0, -78]);

  useEffect(() => {
    document.documentElement.style.overflow = aberto ? "hidden" : "";
    if (aberto) menu.current?.showModal();
    else menu.current?.close();
  }, [aberto]);

  return (
    <>
      <header className="pointer-events-none fixed right-3 top-3 z-50 flex items-center gap-2 font-semibold lg:right-6 lg:top-5">
        <a href="#contato" className="acao pointer-events-auto !hidden lg:!inline-flex" data-tom="papel">Vamos conversar</a>
        <button type="button" onClick={() => setAberto(true)} aria-haspopup="dialog" className="acao pointer-events-auto" data-tom="tinta">
          Menu
          <span aria-hidden className="arco block h-7 w-5 bg-magenta [perspective:60px]">
            <motion.span className="arco block h-full w-full origin-left bg-papel" style={{ rotateY: angulo }} />
          </span>
        </button>
      </header>

      <dialog ref={menu} onClose={() => setAberto(false)} aria-label="Menu" className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent text-tinta backdrop:bg-tinta/60">
        <div className={`flex min-h-dvh flex-col bg-magenta transition-[clip-path] duration-900 ease-porta ${aberto ? "[clip-path:circle(150%_at_calc(100%-4rem)_2.5rem)] starting:[clip-path:circle(0%_at_calc(100%-4rem)_2.5rem)]" : ""}`}>
          <div className="flex shrink-0 justify-end px-3 pt-3 lg:px-6 lg:pt-5">
            <button type="button" onClick={() => setAberto(false)} className="acao" data-tom="tinta">Fechar</button>
          </div>
          <nav aria-label="Seções" className="flex flex-1 flex-col justify-center px-[clamp(1.25rem,4.5vw,5rem)] pb-10">
            {links.map(([nome, href], i) => (
              <a key={href} href={href} onClick={() => setAberto(false)}
                className="menu-item titulo w-fit py-1 text-[clamp(2.1rem,min(8.8svh,10vw),5.4rem)]" style={{ "--i": i } as never}>
                {nome}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
