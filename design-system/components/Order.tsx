"use client";
import { motion } from "framer-motion";
import { Check, CircleCheck, CircleX, Clock, House, ShoppingBasket, Store, Truck, type LucideIcon } from "lucide-react";
import { cn } from "./utils";

export type OrderStatus = "aguardando" | "pago" | "preparando" | "saiu" | "pronto" | "entregue" | "cancelado";

/** Cada status tem cor própria, mas nunca só cor: sempre ícone e nome. */
export const statusMeta: Record<OrderStatus, { label: string; icon: LucideIcon; className: string }> = {
  aguardando: { label: "Aguardando pagamento", icon: Clock, className: "bg-status-warning-tint text-text-primary ring-1 ring-inset ring-brand-yellow" },
  pago: { label: "Pago", icon: Check, className: "bg-surface-sunken text-text-primary ring-1 ring-inset ring-border-field" },
  preparando: { label: "Preparando", icon: ShoppingBasket, className: "bg-surface-brand text-brand-wine" },
  saiu: { label: "Saiu para entrega", icon: Truck, className: "bg-brand-wine text-text-on-brand" },
  pronto: { label: "Pronto para retirar", icon: Store, className: "bg-status-success text-text-on-brand" },
  entregue: { label: "Entregue", icon: CircleCheck, className: "bg-status-success-tint text-text-success" },
  cancelado: { label: "Cancelado", icon: CircleX, className: "bg-status-danger-tint text-text-danger" },
};

export function StatusBadge({ status, className }: { status: OrderStatus; className?: string }) {
  const m = statusMeta[status];
  const Icon = m.icon;
  return (
    <span className={cn("inline-flex h-7 items-center gap-1.5 rounded-pill px-2.5 text-[13px] font-extrabold", m.className, className)}>
      <Icon className="size-4" strokeWidth={2.4} aria-hidden />
      {m.label}
    </span>
  );
}

export type Step = { label: string; time?: string };

/** Linha de etapas do pedido. Feita: check vinho. Atual: anel vermelho e nome em negrito. Por vir: cinza com contorno. */
export function OrderSteps({ steps, current, orientation = "horizontal" }: { steps: Step[]; current: number; orientation?: "horizontal" | "vertical" }) {
  if (orientation === "horizontal")
    return (
      <ol className="flex items-start" aria-label="Etapas do pedido">
        {steps.map((s, i) => {
          const done = i < current;
          const now = i === current;
          return (
            <li key={s.label} className="relative flex flex-1 flex-col items-center text-center" aria-current={now ? "step" : undefined}>
              {i > 0 && <span aria-hidden className={cn("absolute right-1/2 top-[9px] h-[2px] w-full", i <= current ? "bg-brand-wine" : "bg-border-divider")} />}
              <span
                className={cn(
                  "relative z-10 flex size-5 items-center justify-center rounded-pill",
                  done && "bg-brand-wine text-text-on-brand",
                  now && "bg-surface-base ring-[5px] ring-inset ring-brand-red",
                  !done && !now && "bg-surface-base ring-2 ring-inset ring-border-field",
                )}
              >
                {done && <Check className="size-3" strokeWidth={3.5} aria-hidden />}
              </span>
              <span className={cn("mt-1.5 px-0.5 text-[12px] leading-4", now ? "font-extrabold text-text-primary" : done ? "text-text-primary" : "text-text-secondary")}>
                {s.label}
                <span className="sr-only">{done ? ", concluída" : now ? ", etapa atual" : ", por vir"}</span>
              </span>
            </li>
          );
        })}
      </ol>
    );
  return (
    <ol className="flex flex-col" aria-label="Etapas do pedido">
      {steps.map((s, i) => {
        const done = i < current;
        const now = i === current;
        const last = i === steps.length - 1;
        return (
          <li key={s.label} className="relative flex gap-3 pb-5 last:pb-0" aria-current={now ? "step" : undefined}>
            {!last && <span aria-hidden className={cn("absolute left-[11px] top-6 h-[calc(100%-16px)] w-[2px]", i < current ? "bg-brand-wine" : "bg-border-divider")} />}
            <span
              className={cn(
                "relative z-10 mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-pill",
                done && "bg-brand-wine text-text-on-brand",
                now && "bg-surface-base ring-[6px] ring-inset ring-brand-red",
                !done && !now && "bg-surface-base ring-2 ring-inset ring-border-field",
              )}
            >
              {done && <Check className="size-3.5" strokeWidth={3.5} aria-hidden />}
              {now && <motion.span aria-hidden className="absolute inset-0 rounded-pill ring-2 ring-brand-red" animate={{ scale: [1, 1.6], opacity: [0.6, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
            </span>
            <span className="flex flex-1 items-baseline justify-between gap-2">
              <span className={cn("text-[15px] leading-6", now ? "font-extrabold" : done ? "" : "text-text-secondary")}>
                {s.label}
                <span className="sr-only">{done ? ", concluída" : now ? ", etapa atual" : ", por vir"}</span>
              </span>
              {s.time && <span className="text-caption tabular-nums text-text-secondary">{s.time}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}


/**
 * Pista da entrega: loja à esquerda, casa à direita e o caminhão no ponto atual,
 * com os riscos amarelos atrás dele. `progress` vai de 0 a 1.
 */
export function DeliveryTrack({ progress, label }: { progress: number; label: string }) {
  const moving = progress > 0 && progress < 1;
  return (
    <div className="relative overflow-hidden rounded-lg bg-surface-brand px-4 pb-4 pt-3" role="img" aria-label={label}>
      <div className="relative mt-6 h-10">
        <span aria-hidden className="absolute inset-x-6 top-1/2 h-[3px] -translate-y-1/2 rounded-pill bg-[repeating-linear-gradient(90deg,var(--color-border-field)_0_8px,transparent_8px_14px)]" />
        <motion.span
          aria-hidden
          className="absolute left-6 top-1/2 h-[4px] -translate-y-1/2 rounded-pill bg-brand-wine"
          initial={{ width: 0 }}
          animate={{ width: `calc((100% - 48px) * ${progress})` }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        <span className="absolute left-0 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-pill bg-brand-wine text-white">
          <Store className="size-[18px]" aria-hidden />
        </span>
        <span className={cn("absolute right-0 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-pill", progress >= 1 ? "bg-status-success text-white" : "bg-surface-base text-brand-wine ring-2 ring-inset ring-brand-wine")}>
          <House className="size-[18px]" aria-hidden />
        </span>
        <motion.div
          aria-hidden
          className="absolute top-1/2 -translate-x-1/2 -translate-y-[85%]"
          initial={{ left: "24px" }}
          animate={{ left: `calc(24px + (100% - 48px) * ${progress})` }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div className="relative flex items-center" animate={moving ? { y: [0, -2.5, 0] } : undefined} transition={{ duration: 0.45, repeat: Infinity }}>
            {moving && (
              <span className="absolute right-full mr-1 flex flex-col gap-[3px]">
                {[16, 11, 7].map((w, i) => (
                  <motion.span key={i} className="ml-auto h-[3px] rounded-pill bg-brand-yellow" style={{ width: w }} animate={{ opacity: [1, 0.3, 1], x: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }} />
                ))}
              </span>
            )}
            <span className="flex size-10 items-center justify-center rounded-pill bg-brand-red text-white shadow-2">
              <Truck className="size-5" aria-hidden />
            </span>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
