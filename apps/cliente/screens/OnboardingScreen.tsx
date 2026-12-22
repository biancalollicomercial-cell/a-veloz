"use client";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { useState, type ReactNode } from "react";
import { Button, Float, Mascot, MotoRider, SpeedStripes, StripeField, cn, ease, type MascotPose } from "@ds/components";
import { useCliente } from "../store";

/** Faixas da rua correndo para trás, em loop contínuo. */
function RoadDashes() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="absolute bottom-[29px] left-0 right-0 h-[3px] overflow-hidden">
      <motion.div className="flex w-max gap-6" animate={reduce ? undefined : { x: [0, -56] }} transition={{ duration: 0.22, repeat: Infinity, ease: "linear" }}>
        {Array.from({ length: 24 }).map((_, i) => <span key={i} className="h-[3px] w-8 shrink-0 rounded-pill bg-brand-yellow/70" />)}
      </motion.div>
    </div>
  );
}

type Page = { id: string; bg: string; dark: boolean; title: string; text: string; art: ReactNode };

const art = (pose: MascotPose) => (
  <Float amount={8}>
    <Mascot pose={pose} size={250} />
  </Float>
);

const pages: Page[] = [
  { id: "bairro", bg: "bg-brand-red", dark: true, title: "O mercado do bairro na velocidade do guepardo.", text: "Os produtos da loja, com o preço da loja, direto no seu celular.", art: art("apresentando") },
  { id: "ofertas", bg: "bg-surface-brand", dark: false, title: "Ofertas novas toda semana.", text: "E o cupom VELOZ10 dá 10% na sua primeira compra pelo app.", art: art("sacolas") },
  {
    id: "rota",
    bg: "bg-brand-wine",
    dark: true,
    title: "Veja o pedido chegando, rua por rua.",
    text: "Acompanhe a moto no mapa e fale com quem separa suas compras.",
    art: (
      <div className="relative flex h-[250px] w-full items-end justify-center overflow-hidden">
        {/* a rua passa por baixo e o guepardo segue em frente: sensação de velocidade sem andar de ré */}
        <div aria-hidden className="absolute bottom-6 left-0 right-0 h-3 rounded-pill bg-white/15" />
        <RoadDashes />
        <motion.div initial={{ x: -260 }} animate={{ x: 0 }} transition={{ type: "spring", stiffness: 70, damping: 16, delay: 0.15 }}>
          <MotoRider size={190} />
        </motion.div>
      </div>
    ),
  },
];

/** Três páginas de boas-vindas. Arrastar, tocar em Próximo ou pular. A última leva para criar conta. */
export function OnboardingScreen() {
  const { dispatch } = useCliente();
  const [i, setIdx] = useState(0);
  const setI = (n: number) => {
    setIdx(n);
    dispatch({ type: "onboardingDark", value: pages[n].dark });
  };
  const [dir, setDir] = useState(1);
  const p = pages[i];
  const last = i === pages.length - 1;
  const go = (n: number) => {
    if (n < 0 || n >= pages.length) return;
    setDir(n > i ? 1 : -1);
    setI(n);
  };
  const finish = () => dispatch({ type: "onboarding", value: false });
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(i + 1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(i - 1);
  };

  return (
    <motion.div className={cn("absolute inset-0 z-[85] flex flex-col overflow-hidden transition-colors duration-500", p.bg)} aria-roledescription="apresentação" aria-label="Boas-vindas">
      {p.dark ? <StripeField /> : <StripeField tone="onCream" />}
      <div className="relative z-10 flex justify-end px-3 pt-[var(--top-inset)]">
        {!last && (
          <button type="button" onClick={finish} className={cn("h-11 rounded-pill px-4 text-[17px] font-bold", p.dark ? "text-white active:bg-white/10" : "text-text-primary active:bg-brand-cream")}>
            Pular
          </button>
        )}
        {last && <span className="h-11" />}
      </div>

      <AnimatePresence mode="popLayout" initial={false} custom={dir}>
        <motion.div
          key={p.id}
          custom={dir}
          className="relative z-10 flex flex-1 touch-pan-y flex-col px-6"
          variants={{ enter: (d: number) => ({ x: d * 300, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: d * -300, opacity: 0 }) }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.4}
          onDragEnd={onDragEnd}
          role="group"
          aria-label={`${i + 1} de ${pages.length}`}
        >
          <motion.div className="flex flex-1 items-center justify-center" initial={{ scale: 0.7, rotate: -6 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}>
            {p.art}
          </motion.div>
          <SpeedStripes size={40} animate />
          <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.4, ease }} className={cn("mt-3 font-display-italic text-[32px] font-black leading-9", p.dark ? "text-white" : "text-brand-wine")}>
            {p.title}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className={cn("mt-3 text-body", p.dark ? "text-white/90" : "text-text-secondary")}>
            {p.text}
          </motion.p>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 px-6 pb-[calc(var(--bottom-inset)+8px)] pt-6">
        <div className="mb-5 flex gap-2" aria-hidden>
          {pages.map((x, n) => (
            <motion.span key={x.id} className={cn("h-2 rounded-pill", p.dark ? "bg-white" : "bg-brand-wine")} animate={{ width: n === i ? 28 : 8, opacity: n === i ? 1 : 0.35 }} transition={{ duration: 0.3, ease }} />
          ))}
        </div>
        {last ? (
          <div className="flex flex-col gap-2">
            <Button size="lg" block variant="secondary" onClick={() => dispatch({ type: "openAuth", mode: "criar" })}>Criar conta</Button>
            <Button size="lg" block variant="onBrand" onClick={() => dispatch({ type: "openAuth", mode: "entrar" })}>Já tenho conta</Button>
            <button type="button" onClick={finish} className="h-11 text-[17px] font-bold text-white underline underline-offset-4">Explorar sem conta</button>
          </div>
        ) : (
          <Button size="lg" block variant={p.dark ? "secondary" : "primary"} onClick={() => go(i + 1)}>
            Próximo
          </Button>
        )}
      </div>
    </motion.div>
  );
}
