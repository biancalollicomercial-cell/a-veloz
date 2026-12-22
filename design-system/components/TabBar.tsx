"use client";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SpeedBurst } from "./Motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "./utils";

export type TabItem = { id: string; label: string; icon: LucideIcon; badge?: number };

/** Barra de abas do app: só lugares, nunca ações. Ativa com cor, peso e fundo no ícone. */
/** Ícone que dá um pulo quando o número do selo sobe (item novo no carrinho). */
function BumpIcon({ badge, children }: { badge?: number; children: React.ReactNode }) {
  const c = useAnimationControls();
  const prev = useRef(badge ?? 0);
  const [bumps, setBumps] = useState(0);
  useEffect(() => {
    if ((badge ?? 0) > prev.current) setBumps((b) => b + 1);
    if ((badge ?? 0) > prev.current) c.start({ y: [0, -7, 0], rotate: [0, -12, 8, 0], scale: [1, 1.18, 1], transition: { duration: 0.5 } });
    prev.current = badge ?? 0;
  }, [badge, c]);
  return (
    <>
      <motion.span animate={c} className="relative flex">{children}</motion.span>
      <SpeedBurst trigger={bumps} radius={34} count={7} />
    </>
  );
}

export function TabBar({ items, active, onSelect }: { items: TabItem[]; active: string; onSelect: (id: string) => void }) {
  return (
    <nav aria-label="Navegação principal" className="border-t border-border-divider bg-surface-base/95 pb-[var(--tab-bottom,22px)] backdrop-blur-md">
      <ul className="flex">
        {items.map(({ id, label, icon: Icon, badge }) => {
          const on = id === active;
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => onSelect(id)}
                aria-current={on ? "page" : undefined}
                className={cn("flex h-[58px] w-full flex-col items-center justify-center gap-0.5 text-[11px] leading-[13px]", on ? "font-extrabold text-brand-red" : "font-semibold text-text-secondary")}
              >
                <span className="relative flex h-8 w-14 items-center justify-center rounded-pill">
                  {on && <motion.span layoutId="tab-pill" aria-hidden className="absolute inset-0 rounded-pill bg-status-danger-tint" transition={{ type: "spring", stiffness: 500, damping: 36 }} />}
                  <BumpIcon badge={badge}>
                    <Icon className="relative size-[22px]" strokeWidth={on ? 2.4 : 1.9} aria-hidden />
                  </BumpIcon>
                  <AnimatePresence>
                    {!!badge && (
                      <motion.span
                        key={badge}
                        initial={{ scale: 0.4 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        transition={{ type: "spring", stiffness: 600, damping: 18 }}
                        className="absolute -top-1 right-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-brand-red px-1 text-[11px] font-extrabold text-text-on-brand ring-2 ring-surface-base"
                      >
                        {badge > 99 ? "99+" : badge}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                {label}
                {!!badge && <span className="sr-only">, {badge} itens</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
