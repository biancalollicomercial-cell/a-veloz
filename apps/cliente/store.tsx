"use client";
import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";
import { FREE_SHIPPING, productById, TEST_COUPON } from "./data";

export type Tab = "home" | "categorias" | "carrinho" | "pedidos" | "perfil";
export type ProductView = "normal" | "carregando" | "erro";
export type PriceRange = "todos" | "ate10" | "10a30" | "acima30";
export type HomeFilters = { query: string; committed: string; category: string; price: PriceRange; suggesting: boolean };
const initialHome: HomeFilters = { query: "", committed: "", category: "todas", price: "todos", suggesting: false };

type State = {
  tab: Tab;
  stack: string[]; // ids de produto abertos por cima da aba
  cart: Record<string, number>;
  favorites: string[];
  coupon: string | null;
  offline: boolean;
  productView: ProductView;
  home: HomeFilters;
};

type Action =
  | { type: "tab"; tab: Tab }
  | { type: "open"; id: string }
  | { type: "back" }
  | { type: "qty"; id: string; qty: number }
  | { type: "add"; id: string; qty: number }
  | { type: "fav"; id: string }
  | { type: "coupon"; code: string | null }
  | { type: "offline"; value: boolean }
  | { type: "productView"; value: ProductView }
  | { type: "fillCart"; cart: Record<string, number> }
  | { type: "home"; patch: Partial<HomeFilters> }
  | { type: "homeReset" };

export const initialCart = { arroz: 1, cafe: 1, leite: 2 };

const initial: State = { tab: "home", stack: [], cart: initialCart, favorites: [], coupon: null, offline: false, productView: "normal", home: initialHome };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "tab":
      return { ...s, tab: a.tab, stack: [] };
    case "open":
      return { ...s, stack: [...s.stack, a.id] };
    case "back":
      return { ...s, stack: s.stack.slice(0, -1) };
    case "qty": {
      const cart = { ...s.cart };
      if (a.qty <= 0) delete cart[a.id];
      else cart[a.id] = a.qty;
      return { ...s, cart };
    }
    case "add":
      return { ...s, cart: { ...s.cart, [a.id]: (s.cart[a.id] ?? 0) + a.qty } };
    case "fav":
      return { ...s, favorites: s.favorites.includes(a.id) ? s.favorites.filter((f) => f !== a.id) : [...s.favorites, a.id] };
    case "coupon":
      return { ...s, coupon: a.code };
    case "offline":
      return { ...s, offline: a.value };
    case "productView":
      return { ...s, productView: a.value };
    case "fillCart":
      return { ...s, cart: a.cart };
    case "home":
      return { ...s, home: { ...s.home, ...a.patch } };
    case "homeReset":
      return { ...s, home: initialHome };
  }
}

export function totals(cart: Record<string, number>, coupon: string | null) {
  let full = 0;
  let subtotal = 0;
  let count = 0;
  for (const [id, q] of Object.entries(cart)) {
    const p = productById(id);
    full += (p.from ?? p.price) * q;
    subtotal += p.price * q;
    count += q;
  }
  const savings = full - subtotal;
  const couponOff = coupon ? Math.round(subtotal * TEST_COUPON.pct * 100) / 100 : 0;
  const freeShipping = subtotal >= FREE_SHIPPING;
  return { full, subtotal, savings, couponOff, count, freeShipping, total: subtotal - couponOff };
}

const Ctx = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function ClienteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCliente() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCliente fora do ClienteProvider");
  return c;
}
