"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "./utils";

/** Chip de filtro. Selecionado: vinho com marca de check (nada só por cor). */
export function Chip({ label, selected, onClick, count }: { label: string; selected?: boolean; onClick?: () => void; count?: number }) {
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-pill px-4 text-[15px] font-bold transition-colors duration-150 after:absolute after:-inset-y-1 after:inset-x-0 after:content-['']",
        selected
          ? "bg-brand-wine text-text-on-brand"
          : "bg-surface-base text-text-primary ring-1 ring-inset ring-border-field active:bg-surface-sunken",
      )}
    >
      {selected && <Check className="-ml-1 size-4" strokeWidth={3} aria-hidden />}
      {label}
      {count !== undefined && <span className={selected ? "opacity-80" : "text-text-secondary"}>{count}</span>}
    </motion.button>
  );
}
