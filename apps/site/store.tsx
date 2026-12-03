"use client";
import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from "react";
import * as D from "./data";

/** Estado forçado pelo painel do protótipo (vale para a página aberta). */
export type Demo = "carregando" | "erro" | "semPedidos" | null;
/** O que a página de resultado mostra depois de enviar o pedido. */
export type Result = "pixPendente" | "pixPago" | "cartao" | "pixExpirado";
export type Subscription = { plan: string; since: string; next: string; paid: number; day?: string; pay?: "pix" | "cartao"; paused?: boolean } | null;

export type State = {
  user: D.User | null;
  demo: Demo;
  cart: Record<string, number>;
  drawer: boolean;
  favorites: string[];
  coupon: string | null;
  cep: string | null;
  orders: D.Order[];
  lastOrder: string | null;
  result: Result;
  points: number;
  pointsLog: Array<[string, string, number]>;
  redeemed: string[];
  subscription: Subscription;
  notices: D.Notice[];
  /** Pedidos pagos com cartão de crédito pelo próprio site. */
  cardOnSite: string[];
  /** Liberou a tela "Em breve" com a senha. */
  unlocked: boolean;
};

export const initial: State = {
  user: D.demoUser,
  demo: null,
  cart: { arroz: 1, cafe: 1, banana: 2, leite: 4 },
  drawer: false,
  favorites: ["cafe", "maca"],
  coupon: null,
  cep: null,
  orders: D.demoOrders,
  lastOrder: null,
  result: "pixPendente",
  points: D.marinaPoints,
  pointsLog: D.marinaPointsLog,
  redeemed: [],
  subscription: null,
  notices: D.notices,
  cardOnSite: [],
  unlocked: false,
};

type Action =
  | { type: "patch"; patch: Partial<State> }
  | { type: "qty"; id: string; qty: number }
  | { type: "fav"; id: string }
  | { type: "order"; id: string; patch: Partial<D.Order> };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "patch":
      return { ...s, ...a.patch };
    case "qty": {
      const cart = { ...s.cart };
      if (a.qty <= 0) delete cart[a.id];
      else cart[a.id] = Math.min(99, a.qty);
      return { ...s, cart };
    }
    case "fav":
      return { ...s, favorites: s.favorites.includes(a.id) ? s.favorites.filter((f) => f !== a.id) : [...s.favorites, a.id] };
    case "order":
      return { ...s, orders: s.orders.map((o) => (o.id === a.id ? { ...o, ...a.patch } : o)) };
  }
}

const Ctx = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSite() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSite fora do SiteProvider");
  const { state, dispatch } = c;
  const set = useCallback((patch: Partial<State>) => dispatch({ type: "patch", patch }), [dispatch]);
  const qty = useCallback((id: string, q: number) => dispatch({ type: "qty", id, qty: q }), [dispatch]);
  return { state, dispatch, set, qty };
}

/** Números do carrinho: subtotal, desconto do cupom, frete e total. */
export function useCart(mode: D.Mode = "rapida") {
  const { state } = useSite();
  return useMemo(() => {
    const lines = Object.entries(state.cart).map(([id, qty]) => ({ product: D.productById(id), qty }));
    const subtotal = lines.reduce((a, l) => a + l.product.price * l.qty, 0);
    const savings = lines.reduce((a, l) => a + ((l.product.from ?? l.product.price) - l.product.price) * l.qty, 0);
    const discount = state.coupon ? Math.round(subtotal * D.TEST_COUPON.pct * 100) / 100 : 0;
    const fee = subtotal - discount >= D.FREE_SHIPPING ? 0 : D.deliveryFee[mode];
    const count = lines.reduce((a, l) => a + l.qty, 0);
    return { lines, subtotal, savings, discount, fee, total: subtotal - discount + fee, count };
  }, [state.cart, state.coupon, mode]);
}
