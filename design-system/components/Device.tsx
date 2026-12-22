"use client";
import { BatteryFull, Signal, Wifi } from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "./utils";

/** Barra de status do iPhone, só na moldura (no celular real o aparelho desenha a dele). */
export function StatusBar({ tone }: { tone: "light" | "dark" }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 z-[92] flex h-[54px] items-center justify-between px-8 pt-1 text-[17px] font-bold", tone === "light" ? "text-white" : "text-brand-graphite")}>
      <span className="w-14 text-center font-sans tracking-tight">9:41</span>
      <span className="flex items-center gap-1.5">
        <Signal className="size-[17px]" strokeWidth={2.5} />
        <Wifi className="size-[17px]" strokeWidth={2.5} />
        <BatteryFull className="size-6" strokeWidth={1.8} />
      </span>
    </div>
  );
}

/** Margens seguras: fixas na moldura, do aparelho no celular. */
export function deviceVars(device: boolean) {
  return (
    device
      ? { "--top-inset": "59px", "--safe-top": "54px", "--bottom-inset": "34px", "--tab-bottom": "22px" }
      : {
          "--top-inset": "calc(env(safe-area-inset-top, 0px) + 16px)",
          "--safe-top": "env(safe-area-inset-top, 0px)",
          "--bottom-inset": "max(env(safe-area-inset-bottom, 0px), 16px)",
          "--tab-bottom": "max(env(safe-area-inset-bottom, 0px), 8px)",
        }
  ) as CSSProperties;
}

/** true na tela larga (mostra moldura e painéis), false no celular, null antes de medir. */
export function useFrameMode() {
  const [frame, setFrame] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const set = () => setFrame(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return frame;
}

/** iPhone 15 (393 × 852) com a ilha dinâmica por cima do app. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative shrink-0 rounded-[64px] bg-brand-graphite p-[11px] shadow-[0_40px_80px_-20px_rgba(23,19,19,0.45)]">
      <div className="relative isolate h-[852px] w-[393px] overflow-hidden rounded-[53px] [clip-path:inset(0_round_53px)]">
        {children}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[11px] z-[100] h-[37px] w-[126px] -translate-x-1/2 rounded-pill bg-black" />
      </div>
    </div>
  );
}

/** Painel de apresentação: botão de tela ou de estado. */
export function PresenterOption({ on, onClick, children }: { on?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={cn("flex min-h-10 w-full items-center rounded-sm px-3 text-left text-[15px] transition-colors", on ? "bg-brand-graphite font-bold text-white" : "text-text-primary hover:bg-surface-sunken")}>
      {children}
    </button>
  );
}
