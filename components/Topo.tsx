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
      <header className="pointer-events-none fixed right-0 top-0 z-50 flex font-semibold">
        <a href="#contato" className="pointer-events-auto hidden h-14 items-center bg-papel px-6 text-tinta transition-colors duration-300 hover:bg-magenta lg:flex">Vamos conversar</a>
        <button type="button" onClick={() => setAberto(true)} aria-haspopup="dialog" className="pointer-events-auto flex h-14 items-center gap-3 bg-tinta px-5 text-papel lg:pr-[clamp(1.25rem,4.5vw,5rem)]">
          Menu
          <span aria-hidden className="block h-7 w-[1.15rem] bg-magenta [perspective:60px]">
            <motion.span className="block h-full w-full origin-left bg-papel" style={{ rotateY: angulo }} />
          </span>
        </button>
      </header>

      <dialog ref={menu} onClose={() => setAberto(false)} aria-label="Menu" className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent text-tinta backdrop:bg-tinta/60">
        <div className={`flex min-h-dvh flex-col bg-magenta transition-[clip-path] duration-700 ease-porta lg:ml-auto lg:w-1/2 ${aberto ? "[clip-path:inset(0)] starting:[clip-path:inset(0_0_0_100%)]" : ""}`}>
          <div className="flex h-18 shrink-0 items-center justify-end px-[clamp(1.25rem,4.5vw,5rem)]">
            <button type="button" onClick={() => setAberto(false)} className="-mr-2 p-2 text-[1.05rem] font-semibold">Fechar</button>
          </div>
          <nav aria-label="Seções" className="flex flex-1 flex-col justify-center px-[clamp(1.25rem,4.5vw,5rem)] pb-10">
            {links.map(([nome, href]) => (
              <a key={href} href={href} onClick={() => setAberto(false)}
                className="titulo py-1.5 text-[clamp(2.2rem,min(8.6svh,9vw),4.6rem)] transition-[font-stretch] duration-500 ease-porta hover:[font-stretch:110%] focus-visible:[font-stretch:110%]">
                {nome}
              </a>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  );
}
