"use client";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import { BrandHeader, Button, Chip, EmptyState, Float, OrderSteps, StatusBadge, ease, formatBRL, stagger } from "@ds/components";
import { orderTotals, productById, type Order } from "../data";
import { useCliente } from "../store";

type Filter = "todos" | "andamento" | "entregues" | "cancelados";
const filters: Array<{ id: Filter; label: string; test: (o: Order) => boolean }> = [
  { id: "todos", label: "Todos", test: () => true },
  { id: "andamento", label: "Em andamento", test: (o) => !["entregue", "cancelado"].includes(o.status) },
  { id: "entregues", label: "Entregues", test: (o) => o.status === "entregue" },
  { id: "cancelados", label: "Cancelados", test: (o) => o.status === "cancelado" },
];

export function stepsFor(o: Order) {
  const first = o.status === "aguardando" ? "Pagamento" : o.payment === "pix" ? "Pago" : "Confirmado";
  return o.mode === "retirada"
    ? [{ label: first }, { label: "Preparando" }, { label: "Pronto" }, { label: "Retirado" }]
    : [{ label: first }, { label: "Preparando" }, { label: "Saiu" }, { label: "Entregue" }];
}
export function stepIndex(o: Order) {
  return { aguardando: 0, pago: 1, preparando: 1, saiu: 2, pronto: 2, entregue: 4, cancelado: -1 }[o.status];
}
export function itemsSummary(o: Order) {
  const names = o.items.map((i) => productById(i.id).name.split(" ")[0]);
  const n = o.items.reduce((s, i) => s + i.qty, 0);
  return `${names.slice(0, 2).join(", ")}${names.length > 2 ? ` e mais ${names.length - 2}` : ""} · ${n} ${n === 1 ? "item" : "itens"}`;
}

export function OrdersScreen() {
  const { state, dispatch } = useCliente();
  const [filter, setFilter] = useState<Filter>("todos");
  const list = state.orders.filter(filters.find((f) => f.id === filter)!.test);

  if (!state.user)
    return (
      <div className="flex h-full flex-col bg-surface-base">
        <BrandHeader title="Pedidos" />
        <div className="flex flex-1 items-center pb-24">
          <EmptyState pose="entrega" title="Entre para ver seus pedidos." action={<Button block onClick={() => dispatch({ type: "openAuth", mode: "entrar" })}>Entrar</Button>}>
            Acompanhe a entrega em tempo real e veja as compras anteriores.
          </EmptyState>
        </div>
      </div>
    );

  return (
    <div className="flex h-full flex-col bg-surface-base">
      <BrandHeader title="Pedidos" />
      {state.orders.length === 0 ? (
        <div className="flex flex-1 items-center pb-24">
          <EmptyState pose="sacolas" title="Nenhum pedido ainda." action={<Button block onClick={() => dispatch({ type: "tab", tab: "home" })}>Ir às compras</Button>}>
            Seu primeiro pedido aparece aqui, com cada etapa até chegar na sua porta.
          </EmptyState>
        </div>
      ) : (
        <>
          <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-2 pt-4" role="group" aria-label="Filtrar pedidos">
            {filters.map((f) => (
              <Chip key={f.id} label={f.label} count={state.orders.filter(f.test).length} selected={filter === f.id} onClick={() => setFilter(f.id)} />
            ))}
          </div>
          <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-28 pt-2">
            {list.length === 0 ? (
              <p className="py-10 text-center text-body text-text-secondary">Nenhum pedido neste filtro.</p>
            ) : (
              <ul className="space-y-3">
                {list.map((o, n) => {
                  const { total } = orderTotals(o);
                  const idx = stepIndex(o);
                  return (
                    <motion.li key={`${filter}-${o.id}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.36, ease, delay: stagger(n, 0.06) }}>
                      <motion.button whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={() => dispatch({ type: "push", entry: { kind: "pedido", id: o.id } })}
                        className="w-full rounded-md bg-surface-base p-4 text-left shadow-1 ring-1 ring-inset ring-border-divider active:bg-surface-sunken"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-[17px] font-extrabold">Pedido nº {o.id}</p>
                            <p className="text-caption text-text-secondary">{o.date} · {o.mode === "retirada" ? "Retirada" : "Entrega"}</p>
                          </div>
                          <ChevronRight className="mt-1 size-5 shrink-0 text-text-secondary" aria-hidden />
                        </div>
                        <StatusBadge status={o.status} className="mt-3" />
                        <p className="mt-3 text-[15px]">{itemsSummary(o)}</p>
                        {idx >= 0 && o.status !== "aguardando" && (
                          <div className="mt-4">
                            <OrderSteps steps={stepsFor(o)} current={idx} />
                          </div>
                        )}
                        <div className="mt-3 flex items-baseline justify-between border-t border-border-divider pt-3">
                          <span className="text-[15px] text-text-secondary">{o.when}</span>
                          <span className="font-display-italic text-[17px] font-black tabular-nums">{formatBRL(total)}</span>
                        </div>
                      </motion.button>
                    </motion.li>
                  );
                })}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
