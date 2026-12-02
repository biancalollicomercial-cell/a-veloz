"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Float, Marquee, Mascot, SpeedStripes, StripeField, cn, ease, useToast, type MascotPose, type PromoSlide } from "@ds/components";
import { TEST_COUPON } from "../data";

function Slide({ title, text, pose, cta, tone, onCta }: { title: ReactNode; text: string; pose: MascotPose; cta?: string; tone: "red" | "cream" | "yellow" | "wine"; onCta?: () => void }) {
  const dark = tone === "red" || tone === "wine";
  return (
    <div className="relative h-full">
      {dark ? <StripeField /> : <StripeField tone="onCream" />}
      <div className="relative z-10 flex h-full max-w-[208px] flex-col justify-center px-5">
        <motion.h3
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease, delay: 0.12 }}
          className={cn("font-display-italic text-[25px] font-black leading-[27px]", tone === "cream" ? "text-brand-wine" : tone === "yellow" ? "text-brand-graphite" : "text-white")}
        >
          {title}
        </motion.h3>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className={cn("mt-1.5 text-[14px] font-semibold leading-[19px]", dark ? "text-white" : "text-text-primary")}>
          {text}
        </motion.p>
        {cta && (
          <motion.button
            type="button"
            onClick={onCta}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32, duration: 0.3, ease }}
            whileTap={{ scale: 0.95 }}
            className={cn("mt-3 h-9 self-start rounded-pill px-4 text-[14px] font-extrabold", dark ? "bg-white text-brand-red" : tone === "yellow" ? "bg-brand-graphite text-white" : "bg-brand-red text-white")}
          >
            {cta}
          </motion.button>
        )}
      </div>
      <motion.div className="absolute -bottom-2 -right-2 z-0" initial={{ x: 60, opacity: 0, rotate: 8 }} animate={{ x: 0, opacity: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.08 }}>
        <Float amount={5}>
          <Mascot pose={pose} size={160} />
        </Float>
      </motion.div>
    </div>
  );
}

export function usePromoSlides(goOffers: () => void, goCategory: (id: string) => void): PromoSlide[] {
  const toast = useToast();
  return [
    {
      id: "ofertas",
      label: "Até 17% off na mercearia",
      className: "bg-brand-red",
      content: <Slide tone="red" pose="sacolas" title="Até 17% off na mercearia" text="Arroz, café e feijão com preço de feira." cta="Ver ofertas" onCta={goOffers} />,
    },
    {
      id: "frete",
      label: "Frete grátis acima de R$ 120",
      className: "bg-surface-brand",
      content: <Slide tone="cream" pose="entrega" title={<>Frete grátis acima de R$&nbsp;120</>} text="E chega em até 1 hora no seu bairro." />,
    },
    {
      id: "cupom",
      label: "10% off com o cupom VELOZ10",
      className: "bg-brand-yellow",
      content: (
        <Slide
          tone="yellow"
          pose="guepardo-de-bone-vermelho-fazendo-joinha"
          title={<>10% off com {TEST_COUPON.code}</>}
          text="Na primeira compra pelo app."
          cta="Copiar cupom"
          onCta={async () => {
            try {
              await navigator.clipboard.writeText(TEST_COUPON.code);
            } catch {}
            toast({ message: `Cupom ${TEST_COUPON.code} copiado. Cole no carrinho.`, duration: 2600 });
          }}
        />
      ),
    },
    {
      id: "hortifruti",
      label: "Hortifrúti fresquinho todo dia",
      className: "bg-brand-wine",
      content: <Slide tone="wine" pose="cesta-cheia" title="Hortifrúti fresquinho todo dia" text="Escolhido no ponto pela nossa equipe." cta="Ver frutas" onCta={() => goCategory("hortifruti")} />,
    },
  ];
}

const ticker = ["Entrega em até 1 hora", "Frete grátis acima de R$ 120", `Cupom ${TEST_COUPON.code}: 10% off`, "Ofertas valem até sábado", "Retire na loja sem frete"];

/** Faixa grafite que corre embaixo do cabeçalho, com os riscos amarelos separando os avisos. */
export function PromoTicker() {
  return (
    <div className="relative z-10 bg-brand-graphite py-2 text-white" aria-label="Avisos da loja">
      <Marquee speed={36}>
        {ticker.map((t) => (
          <span key={t} className="flex items-center gap-3 pr-3 text-[13px] font-bold whitespace-nowrap">
            {t}
            <SpeedStripes size={18} />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
