"use client";
import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from "react";
import * as D from "./data";

/** Estado forçado pelo painel do protótipo (vale para a página aberta). */
export type Demo = "vazio" | "carregando" | "baixo" | "filaVazia" | null;

export type State = {
  role: D.Role | null;
  demo: Demo;
  orders: D.AdminOrder[];
  stock: D.Stock[];
  coupons: D.Coupon[];
  catTree: D.CatNode[];
  plans: D.Plan[];
  rewards: typeof D.rewards;
  loyalty: typeof D.loyaltyRules;
  notices: D.Notice[];
  modes: typeof D.deliveryModes;
  slots: D.Slot[];
  couriers: D.Courier[];
  routes: D.OpenRoute[];
  incidents: D.Incident[];
  fines: D.Fine[];
  audit: D.Audit[];
  moves: typeof D.moves;
  prices: Record<string, number>;
  /** Edições de produto feitas no protótipo (nome, unidade, categoria, descrição, promoção). */
  productEdits: Record<string, Partial<{ name: string; unit: string; category: string; description: string; promo: number | null }>>;
  /** Produtos criados no protótipo. */
  newProducts: Array<{ id: string; name: string; unit: string; category: string; description: string; price: number }>;
  /** Pedido aberto na Separação. */
  picking: string | null;
  /** Busca da barra de cima (vai para Pedidos). */
  search: string;
};

export const initial: State = {
  role: "gerencia",
  demo: null,
  orders: D.orders,
  stock: D.stock,
  coupons: D.coupons,
  catTree: D.catTree,
  plans: D.plans,
  rewards: D.rewards,
  loyalty: D.loyaltyRules,
  notices: D.notices,
  modes: D.deliveryModes,
  slots: D.slots,
  couriers: D.couriers,
  routes: D.openRoutes,
  incidents: D.incidents,
  fines: D.fines,
  audit: D.audit,
  moves: D.moves,
  prices: Object.fromEntries(D.products.map((p) => [p.id, p.from ?? p.price])),
  productEdits: {},
  newProducts: [],
  picking: "4827",
  search: "",
};

type Action =
  | { type: "patch"; patch: Partial<State> }
  | { type: "order"; id: string; patch: Partial<D.AdminOrder>; event?: string }
  | { type: "log"; action: string; target: string; order?: string };

function now() {
  return "02/12 12:10";
}

function reducer(s: State, a: Action): State {
  const who = s.role ? D.staff[s.role].name : "Sistema";
  const first = who.split(" ")[0];
  switch (a.type) {
    case "patch":
      return { ...s, ...a.patch };
    case "order":
      return {
        ...s,
        orders: s.orders.map((o) => (o.id === a.id ? { ...o, ...a.patch, history: a.event ? [...o.history, ["12:10", `${a.event} · ${first}`]] : o.history } : o)),
        audit: a.event ? [{ id: `a${s.audit.length + 1}-${Date.now()}`, at: now(), who, action: a.event, target: `Pedido ${a.id}`, order: a.id }, ...s.audit] : s.audit,
      };
    case "log":
      return { ...s, audit: [{ id: `a${s.audit.length + 1}-${Date.now()}`, at: now(), who, action: a.action, target: a.target, order: a.order }, ...s.audit] };
  }
}

const Ctx = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAdmin() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAdmin fora do AdminProvider");
  const { state, dispatch } = c;
  const set = useCallback((patch: Partial<State>) => dispatch({ type: "patch", patch }), [dispatch]);
  const log = useCallback((action: string, target: string, order?: string) => dispatch({ type: "log", action, target, order }), [dispatch]);
  return { state, dispatch, set, log };
}
