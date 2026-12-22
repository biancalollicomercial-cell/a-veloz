"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Trash2 } from "lucide-react";
import { cn, ease } from "./utils";

/**
 * Seletor de quantidade. Em 1, o "menos" vira lixeira (remover).
 * O número gira na direção da mudança.
 */
export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  size = "md",
  tone = "outline",
  itemName,
  className,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "md" | "sm";
  tone?: "outline" | "brand";
  itemName: string;
  className?: string;
}) {
  const h = size === "md" ? "h-11" : "h-9";
  const btn = size === "md" ? "w-11" : "w-9";
  const removes = value <= 1 && min === 0;
  const brand = tone === "brand";
  return (
    <div
      role="group"
      aria-label={`Quantidade de ${itemName}`}
      className={cn(
        "inline-flex items-center rounded-pill",
        h,
        brand ? "bg-brand-red text-text-on-brand" : "bg-surface-base ring-[1.5px] ring-inset ring-border-field text-text-primary",
        className,
      )}
    >
      <motion.button
        whileTap={{ scale: 0.85 }}
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={removes ? `Remover ${itemName}` : `Diminuir quantidade de ${itemName}`}
        className={cn("relative flex h-full items-center justify-center rounded-pill disabled:opacity-40", btn, size === "sm" && "after:absolute after:-inset-1 after:content-['']")}
      >
        {removes ? <Trash2 className="size-[18px]" aria-hidden /> : <Minus className="size-[18px]" aria-hidden />}
      </motion.button>
      <span className="relative flex h-full w-7 items-center justify-center overflow-hidden text-[17px] font-extrabold tabular-nums" aria-live="polite">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={value}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.18, ease }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <motion.button
        whileTap={{ scale: 0.85 }}
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Aumentar quantidade de ${itemName}`}
        className={cn("relative flex h-full items-center justify-center rounded-pill disabled:opacity-40", btn, size === "sm" && "after:absolute after:-inset-1 after:content-['']")}
      >
        <Plus className="size-[18px]" aria-hidden />
      </motion.button>
    </div>
  );
}
