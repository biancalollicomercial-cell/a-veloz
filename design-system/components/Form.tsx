"use client";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { cn } from "./utils";

/** Cartão de opção (rádio). Selecionado: borda vinho grossa + marcador cheio. Nunca só cor. */
export function OptionCard({
  name,
  value,
  checked,
  onChange,
  title,
  detail,
  aside,
  icon: Icon,
  disabled,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
  title: string;
  detail?: ReactNode;
  aside?: ReactNode;
  icon?: LucideIcon;
  disabled?: boolean;
}) {
  return (
    <label
      className={cn(
        "flex min-h-[60px] cursor-pointer items-center gap-3 rounded-md px-4 py-3 transition-shadow",
        checked ? "bg-surface-base ring-2 ring-inset ring-brand-wine" : "bg-surface-base ring-[1.5px] ring-inset ring-border-field",
        disabled && "cursor-not-allowed opacity-50",
      )}
    >
      <input type="radio" name={name} value={value} checked={checked} disabled={disabled} onChange={() => onChange(value)} className="peer sr-only" />
      <span aria-hidden className={cn("flex size-5 shrink-0 items-center justify-center rounded-pill ring-2 ring-inset", checked ? "ring-brand-wine" : "ring-border-field")}>
        {checked && <span className="size-2.5 rounded-pill bg-brand-wine" />}
      </span>
      {Icon && <Icon className="size-5 shrink-0" aria-hidden />}
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-bold leading-5">{title}</span>
        {detail && <span className="mt-0.5 block text-caption text-text-secondary">{detail}</span>}
      </span>
      {aside && <span className="shrink-0 text-[15px] font-bold">{aside}</span>}
    </label>
  );
}

/** Linha de lista tocável (perfil, configurações). 52 de altura mínima. */
export function ListRow({ icon: Icon, label, detail, onClick, tone = "default", trailing }: { icon?: LucideIcon; label: string; detail?: string; onClick?: () => void; tone?: "default" | "danger"; trailing?: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="flex min-h-[52px] w-full items-center gap-3 px-4 py-2 text-left active:bg-surface-sunken">
      {Icon && <Icon className={cn("size-[22px] shrink-0", tone === "danger" ? "text-text-danger" : "text-text-primary")} aria-hidden />}
      <span className="min-w-0 flex-1">
        <span className={cn("block text-body", tone === "danger" && "font-bold text-text-danger")}>{label}</span>
        {detail && <span className="block truncate text-caption text-text-secondary">{detail}</span>}
      </span>
      {trailing ?? (tone === "default" && <ChevronRight className="size-5 shrink-0 text-text-secondary" aria-hidden />)}
    </button>
  );
}

/** Barra de navegação de tela empilhada: voltar, título curto centralizado e uma ação opcional. */
export function NavBar({ title, onBack, action, className }: { title?: string; onBack?: () => void; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("relative z-20 flex h-11 items-center px-1", className)}>
      {onBack ? (
        <button type="button" onClick={onBack} aria-label="Voltar" className="flex size-11 items-center justify-center rounded-pill active:bg-surface-sunken">
          <ChevronLeft className="size-7" aria-hidden />
        </button>
      ) : (
        <span className="size-11" />
      )}
      <span className="flex-1 truncate text-center text-[17px] font-extrabold">{title}</span>
      <span className="flex min-w-11 justify-end">{action}</span>
    </div>
  );
}

/** Código de 6 números. Um campo real por baixo (cola, autocompletar do SMS), caixas só de leitura por cima. */
export function OtpInput({ value, onChange, error, label = "Código de 6 números", length = 6 }: { value: string; onChange: (v: string) => void; error?: boolean; label?: string; length?: number }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className="relative" onClick={() => ref.current?.focus()}>
      <input
        ref={ref}
        aria-label={label}
        aria-invalid={error || undefined}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, length))}
        className="peer absolute inset-0 z-10 h-full w-full cursor-text opacity-0"
      />
      <div aria-hidden className="flex justify-between gap-2">
        {Array.from({ length }).map((_, i) => {
          const active = i === Math.min(value.length, length - 1);
          return (
            <span
              key={i}
              className={cn(
                length <= 4 ? "flex h-16 flex-1 items-center text-[30px]!" : "flex h-14 flex-1 items-center", "flex items-center justify-center rounded-sm bg-surface-base text-[24px] font-extrabold tabular-nums ring-inset",
                error ? "ring-2 ring-status-danger" : active ? "ring-2 ring-brand-wine" : "ring-[1.5px] ring-border-field",
              )}
            >
              {value[i] ?? ""}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Título grande de aba (iOS large title) com espaço para uma ação à direita. */
export function LargeTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-3 px-4 pt-2">
      <h1 className="font-display-italic text-[34px] font-extrabold leading-10">{children}</h1>
      {aside}
    </div>
  );
}

/** Interruptor liga/desliga (51 × 31, como o do iOS). Ligado: vermelho com bolinha à direita. */
export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-[31px] w-[51px] shrink-0 rounded-pill transition-colors duration-200", checked ? "bg-brand-red" : "bg-border-field")}
    >
      <span aria-hidden className={cn("absolute top-[2px] size-[27px] rounded-pill bg-white shadow-1 transition-[left] duration-200", checked ? "left-[22px]" : "left-[2px]")} />
    </button>
  );
}

/** Controle segmentado (duas ou três opções curtas). */
export function Segmented<T extends string>({ options, value, onChange, label }: { options: Array<{ id: T; label: string }>; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-md bg-surface-sunken p-1 ring-1 ring-inset ring-border-divider">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          onClick={() => onChange(o.id)}
          className={cn("h-10 flex-1 rounded-sm text-[15px] transition-colors", value === o.id ? "bg-surface-base font-extrabold shadow-1" : "font-semibold text-text-secondary")}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

/** Título de seção dentro de folhas e listas. */
export function SectionTitle({ children, aside, id }: { children: ReactNode; aside?: ReactNode; id?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h3 id={id} className="text-[17px] font-extrabold">{children}</h3>
      {aside}
    </div>
  );
}
