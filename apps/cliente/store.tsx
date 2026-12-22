"use client";
import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";
import { demoOrders, demoUser, FREE_SHIPPING, productById, recentSearches, TEST_COUPON, type Order, type User } from "./data";

export type Tab = "home" | "categorias" | "carrinho" | "pedidos" | "perfil";
export type ProductView = "normal" | "carregando" | "erro";
export type PriceRange = "todos" | "ate10" | "10a30" | "acima30";
export type HomeFilters = { query: string; committed: string; category: string; price: PriceRange; suggesting: boolean };
const initialHome: HomeFilters = { query: "", committed: "", category: "todas", price: "todos", suggesting: false };

/** Busca: o que foi digitado, o que foi buscado, filtros e se a busca falhou. */
export type SearchState = { query: string; committed: string | null; category: string; price: PriceRange; error: boolean };
const initialSearch: SearchState = { query: "", committed: null, category: "todas", price: "todos", error: false };

/** Telas empilhadas por cima das abas. */
export type AuthMode = "entrar" | "criar";
export type AuthDemo = "enviando" | "invalido" | "erros" | "criada" | null;
export type Entry = { kind: "produto"; id: string } | { kind: "busca" } | { kind: "favoritos" } | { kind: "pedido"; id: string } | { kind: "auth"; mode: AuthMode };
export type SheetId = "filtros" | "checkout" | "confirmacao" | "entrar" | "contato" | "chat";
export type CheckoutView = "normal" | "carregando" | "semHorarios" | "semCep" | "cpfInvalido";
export type PixView = "aguardando" | "indisponivel" | "pago";

export type State = {
  splash: boolean;
  /** Apresentação do app na primeira abertura. */
  onboarding: boolean;
  /** Se a página atual do onboarding tem fundo escuro (para a cor da barra de status). */
  onboardingDark: boolean;
  tab: Tab;
  stack: Entry[];
  sheet: SheetId | null;
  dialog: "sair" | null;
  cart: Record<string, number>;
  favorites: string[];
  coupon: string | null;
  offline: boolean;
  productView: ProductView;
  home: HomeFilters;
  search: SearchState;
  /** Busca dentro da aba Categorias. */
  catQuery: string;
  recent: string[];
  user: User | null;
  /** Folha para reabrir depois de entrar (ex.: o checkout). */
  afterLogin: SheetId | null;
  contactKind: "email" | "phone";
  /** Só para o painel de apresentação: abre o Entrar já num estado. */
  authDemo: AuthDemo;
  notifications: boolean;
  orders: Order[];
  /** Pedido recém-feito, mostrado na confirmação. */
  lastOrder: string | null;
  checkoutView: CheckoutView;
  pixView: PixView;
};

type Action =
  | { type: "splash"; value: boolean }
  | { type: "tab"; tab: Tab }
  | { type: "open"; id: string }
  | { type: "push"; entry: Entry }
  | { type: "back" }
  | { type: "sheet"; sheet: SheetId | null }
  | { type: "dialog"; dialog: "sair" | null }
  | { type: "qty"; id: string; qty: number }
  | { type: "add"; id: string; qty: number }
  | { type: "fav"; id: string }
  | { type: "setFavorites"; ids: string[] }
  | { type: "coupon"; code: string | null }
  | { type: "offline"; value: boolean }
  | { type: "productView"; value: ProductView }
  | { type: "fillCart"; cart: Record<string, number> }
  | { type: "home"; patch: Partial<HomeFilters> }
  | { type: "homeReset" }
  | { type: "search"; patch: Partial<SearchState> }
  | { type: "searchCommit"; term: string }
  | { type: "searchReset" }
  | { type: "catQuery"; value: string }
  | { type: "setRecent"; items: string[] }
  | { type: "login"; user?: User }
  | { type: "logout" }
  | { type: "user"; patch: Partial<User> }
  | { type: "afterLogin"; sheet: SheetId | null }
  | { type: "contactKind"; kind: "email" | "phone" }
  | { type: "authDemo"; value: AuthDemo }
  | { type: "onboarding"; value: boolean }
  | { type: "onboardingDark"; value: boolean }
  | { type: "openAuth"; mode: AuthMode }
  | { type: "closeAuth" }
  | { type: "notifications"; value: boolean }
  | { type: "setOrders"; orders: Order[] }
  | { type: "order"; id: string; patch: Partial<Order> }
  | { type: "placeOrder"; order: Order }
  | { type: "lastOrder"; id: string | null }
  | { type: "checkoutView"; value: CheckoutView }
  | { type: "pixView"; value: PixView };

export const initialCart = { arroz: 1, cafe: 1, leite: 2 };
export const initialFavorites = ["cafe", "banana", "ovos"];

const initial: State = {
  splash: true,
  onboarding: true,
  onboardingDark: true,
  tab: "home",
  stack: [],
  sheet: null,
  dialog: null,
  cart: initialCart,
  favorites: initialFavorites,
  coupon: null,
  offline: false,
  productView: "normal",
  home: initialHome,
  search: initialSearch,
  catQuery: "",
  recent: recentSearches,
  user: demoUser,
  afterLogin: null,
  contactKind: "phone",
  authDemo: null,
  notifications: true,
  orders: demoOrders,
  lastOrder: null,
  checkoutView: "normal",
  pixView: "aguardando",
};

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "splash":
      return { ...s, splash: a.value };
    case "tab":
      return { ...s, tab: a.tab, stack: [], sheet: null };
    case "open":
      return { ...s, stack: [...s.stack, { kind: "produto", id: a.id }] };
    case "push":
      return { ...s, stack: [...s.stack, a.entry] };
    case "back":
      return { ...s, stack: s.stack.slice(0, -1) };
    case "sheet":
      return { ...s, sheet: a.sheet };
    case "dialog":
      return { ...s, dialog: a.dialog };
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
    case "setFavorites":
      return { ...s, favorites: a.ids };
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
    case "search":
      return { ...s, search: { ...s.search, ...a.patch } };
    case "searchCommit": {
      const term = a.term.trim();
      const recent = term ? [term, ...s.recent.filter((r) => r.toLowerCase() !== term.toLowerCase())].slice(0, 6) : s.recent;
      return { ...s, recent, search: { ...s.search, query: term, committed: term, error: false } };
    }
    case "searchReset":
      return { ...s, search: initialSearch };
    case "catQuery":
      return { ...s, catQuery: a.value };
    case "setRecent":
      return { ...s, recent: a.items };
    case "login":
      return { ...s, user: a.user ?? demoUser };
    case "logout":
      return { ...s, user: null, dialog: null };
    case "user":
      return s.user ? { ...s, user: { ...s.user, ...a.patch } } : s;
    case "afterLogin":
      return { ...s, afterLogin: a.sheet };
    case "contactKind":
      return { ...s, contactKind: a.kind };
    case "onboarding":
      return { ...s, onboarding: a.value, onboardingDark: true };
    case "onboardingDark":
      return { ...s, onboardingDark: a.value };
    case "openAuth":
      return { ...s, sheet: null, onboarding: false, stack: [...s.stack.filter((e) => e.kind !== "auth"), { kind: "auth", mode: a.mode }] };
    case "closeAuth":
      return { ...s, stack: s.stack.filter((e) => e.kind !== "auth") };
    case "authDemo":
      return { ...s, authDemo: a.value };
    case "notifications":
      return { ...s, notifications: a.value };
    case "setOrders":
      return { ...s, orders: a.orders };
    case "order":
      return { ...s, orders: s.orders.map((o) => (o.id === a.id ? { ...o, ...a.patch } : o)) };
    case "placeOrder":
      return { ...s, orders: [a.order, ...s.orders.filter((o) => o.id !== a.order.id)], lastOrder: a.order.id, cart: {}, coupon: null };
    case "lastOrder":
      return { ...s, lastOrder: a.id };
    case "checkoutView":
      return { ...s, checkoutView: a.value };
    case "pixView":
      return { ...s, pixView: a.value };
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
