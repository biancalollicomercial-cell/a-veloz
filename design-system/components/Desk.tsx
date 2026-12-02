"use client";
/**
 * Componentes de tela grande (painel administrativo e site).
 * Densidade maior que no app: texto de 14 a 15 px, linhas de 44 px, mas o mesmo vermelho, vinho e creme.
 */
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUp, ChevronDown, X, type LucideIcon } from "lucide-react";
import { useEffect, useId, useRef, type ComponentProps, type ReactNode } from "react";
import { cn, ease } from "./utils";

/** Janela por cima da página. Fecha pelo X, pelo Esc ou clicando fora. O foco vai para dentro ao abrir. */
export function Modal({
  open, onClose, title, subtitle, children, footer, size = "md",
}: {
  open: boolean; onClose: () => void; title: string; subtitle?: ReactNode; children: ReactNode; footer?: ReactNode; size?: "sm" | "md" | "lg";
}) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(() => {
      const el = box.current?.querySelector<HTMLElement>("[autofocus], input, textarea, select, button:not([data-close])");
      el?.focus();
    }, 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto px-4 py-10 sm:py-16">
          <motion.div aria-hidden className="fixed inset-0 bg-brand-graphite" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={box}
            role="dialog"
            aria-modal="true"
            aria-labelledby={id}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease }}
            className={cn("relative w-full rounded-lg bg-surface-base shadow-3", size === "sm" ? "max-w-[440px]" : size === "md" ? "max-w-[640px]" : "max-w-[900px]")}
          >
            <header className="flex items-start gap-3 border-b border-border-divider px-6 py-4">
              <div className="min-w-0 flex-1">
                <h2 id={id} className="text-[20px] font-extrabold leading-7">{title}</h2>
                {subtitle && <div className="mt-0.5 text-[14px] text-text-secondary">{subtitle}</div>}
              </div>
              <button type="button" data-close onClick={onClose} aria-label="Fechar" className="-mr-2 flex size-10 items-center justify-center rounded-pill hover:bg-surface-sunken">
                <X className="size-5" aria-hidden />
              </button>
            </header>
            <div className="px-6 py-5 text-[15px] leading-[22px]">{children}</div>
            {footer && <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-border-divider px-6 py-4">{footer}</footer>}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/** Botão de mesa (mais baixo que o do app). */
export function DeskButton({
  variant = "primary", icon: Icon, children, className, ...rest
}: ComponentProps<"button"> & { variant?: "primary" | "secondary" | "ghost" | "danger"; icon?: LucideIcon }) {
  const v = {
    primary: "bg-brand-red text-white hover:bg-brand-wine disabled:bg-[#E9A3AE]",
    secondary: "bg-surface-base text-text-primary ring-1 ring-inset ring-border-field hover:bg-surface-sunken disabled:text-text-secondary",
    ghost: "text-text-primary hover:bg-surface-sunken disabled:text-text-secondary",
    danger: "bg-surface-base text-text-danger ring-1 ring-inset ring-status-danger hover:bg-status-danger-tint disabled:opacity-50",
  }[variant];
  return (
    <button type="button" className={cn("inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-sm px-4 text-[14px] font-bold transition-colors disabled:cursor-not-allowed", v, className)} {...rest}>
      {Icon && <Icon className="size-4 shrink-0" aria-hidden />}
      {children}
    </button>
  );
}

/** Abas de página. Teclado: setas trocam de aba. */
export function Tabs<T extends string>({ tabs, value, onChange, label, className }: { tabs: Array<{ id: T; label: string; count?: number }>; value: T; onChange: (v: T) => void; label: string; className?: string }) {
  const layout = useId();
  return (
    <div role="tablist" aria-label={label} className={cn("flex gap-1 overflow-x-auto border-b border-border-divider", className)}>
      {tabs.map((t, i) => {
        const on = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={on}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") onChange(tabs[(i + 1) % tabs.length].id);
              if (e.key === "ArrowLeft") onChange(tabs[(i - 1 + tabs.length) % tabs.length].id);
            }}
            className={cn("relative flex h-11 shrink-0 items-center gap-2 px-3 text-[14px] transition-colors", on ? "font-extrabold text-text-primary" : "font-semibold text-text-secondary hover:text-text-primary")}
          >
            {t.label}
            {t.count !== undefined && <span className={cn("rounded-pill px-1.5 text-[12px] font-bold", on ? "bg-brand-wine text-white" : "bg-surface-sunken")}>{t.count}</span>}
            {on && <motion.span layoutId={layout} className="absolute inset-x-2 -bottom-px h-[3px] rounded-pill bg-brand-red" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
          </button>
        );
      })}
    </div>
  );
}

/** Cartão de painel com título opcional e ação à direita. */
export function Card({ title, action, children, className, pad = true }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={cn("rounded-lg bg-surface-base ring-1 ring-inset ring-border-divider", className)}>
      {(title || action) && (
        <header className="flex min-h-12 items-center justify-between gap-3 px-5 pt-3">
          {title && <h2 className="text-[16px] font-extrabold">{title}</h2>}
          {action}
        </header>
      )}
      <div className={cn(pad && "px-5 pb-5 pt-3")}>{children}</div>
    </section>
  );
}

/** Selo curto de estado. Sempre texto; a cor ajuda, nunca decide sozinha. */
export function Pill({ tone = "neutral", icon: Icon, children, className }: { tone?: "neutral" | "success" | "warning" | "danger" | "brand" | "dark"; icon?: LucideIcon; children: ReactNode; className?: string }) {
  const t = {
    neutral: "bg-surface-sunken text-text-primary ring-1 ring-inset ring-border-divider",
    success: "bg-status-success-tint text-text-success",
    warning: "bg-status-warning-tint text-text-primary ring-1 ring-inset ring-brand-yellow",
    danger: "bg-status-danger-tint text-text-danger",
    brand: "bg-surface-brand text-brand-wine",
    dark: "bg-brand-wine text-white",
  }[tone];
  return (
    <span className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-pill px-2 py-0.5 text-[12px] font-extrabold leading-5", t, className)}>
      {Icon && <Icon className="size-3.5" aria-hidden />}
      {children}
    </span>
  );
}

/** Campo de mesa com rótulo sempre visível. */
export function DeskField({ label, hint, error, className, children }: { label: string; hint?: string; error?: string; className?: string; children: (id: string, describedBy?: string) => ReactNode }) {
  const id = useId();
  const d = error ? `${id}-e` : hint ? `${id}-h` : undefined;
  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <label htmlFor={id} className="text-[14px] font-bold">{label}</label>
      {children(id, d)}
      {hint && !error && <p id={`${id}-h`} className="text-[13px] text-text-secondary">{hint}</p>}
      {error && <p id={`${id}-e`} className="text-[13px] font-bold text-text-danger">{error}</p>}
    </div>
  );
}

export const inputClass =
  "h-10 w-full min-w-0 rounded-sm bg-surface-base px-3 text-[15px] outline-none ring-1 ring-inset ring-border-field placeholder:text-text-secondary focus:ring-2 focus:ring-brand-wine aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-status-danger";
export const textareaClass = inputClass.replace("h-10", "min-h-[88px] py-2 resize-y");

/** Seleção nativa (teclado e leitor de tela de graça), com a seta da marca. */
export function Select({ className, children, ...rest }: ComponentProps<"select">) {
  return (
    <span className={cn("relative inline-flex", className)}>
      <select className={cn(inputClass, "appearance-none pr-9")} {...rest}>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
    </span>
  );
}

/** Indicador do dia: rótulo, valor e variação contra um período nomeado. */
export function StatTile({ label, value, delta, deltaLabel, upIsGood = true, children }: { label: string; value: ReactNode; delta?: number; deltaLabel?: string; upIsGood?: boolean; children?: ReactNode }) {
  const good = delta === undefined ? undefined : delta === 0 ? undefined : (delta > 0) === upIsGood;
  return (
    <div className="rounded-lg bg-surface-base p-4 ring-1 ring-inset ring-border-divider">
      <p className="text-[14px] font-bold text-text-secondary">{label}</p>
      <p className="mt-1 text-[28px] font-extrabold leading-8">{value}</p>
      {delta !== undefined && (
        <p className={cn("mt-1 inline-flex items-center gap-1 text-[13px] font-bold", good === undefined ? "text-text-secondary" : good ? "text-text-success" : "text-text-danger")}>
          {delta > 0 ? <ArrowUp className="size-3.5" aria-hidden /> : delta < 0 ? <ArrowDown className="size-3.5" aria-hidden /> : null}
          {delta > 0 ? "+" : ""}
          {delta.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% {deltaLabel}
        </p>
      )}
      {children}
    </div>
  );
}

/** Tabela: cabeçalho fixo, linhas de 44 px e rolagem própria na horizontal. */
export function Table({ head, children, caption, className }: { head: Array<string | { label: string; align?: "right" | "center"; className?: string }>; children: ReactNode; caption: string; className?: string }) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full border-separate border-spacing-0 text-left text-[14px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {head.map((h, i) => {
              const c = typeof h === "string" ? { label: h } : h;
              return (
                <th key={i} scope="col" className={cn("sticky top-0 border-b border-border-divider bg-surface-base px-3 py-2.5 text-[13px] font-bold text-text-secondary first:pl-5 last:pr-5", c.align === "right" && "text-right", c.align === "center" && "text-center", c.className)}>
                  {c.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="[&>tr>td]:border-b [&>tr>td]:border-border-divider [&>tr>td]:px-3 [&>tr>td]:py-2.5 [&>tr>td:first-child]:pl-5 [&>tr>td:last-child]:pr-5 [&>tr:last-child>td]:border-b-0">
          {children}
        </tbody>
      </table>
    </div>
  );
}

/** Título da página, descrição curta e ações. */
export function PageHeader({ title, description, actions }: { title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <motion.h1 initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease }} className="font-display-italic text-[32px] font-black leading-9">
          {title}
        </motion.h1>
        {description && <p className="mt-1 max-w-[70ch] text-[15px] text-text-secondary">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
