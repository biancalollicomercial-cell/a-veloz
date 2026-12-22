"use client";
import { createContext, useContext, useMemo, useReducer, type ReactNode } from "react";
import { activeRoute, availableRoutes, fines, goals, history, offerRoute, statement, type Done, type Entry, type Fine, type Goal, type IncidentType, type Route } from "./data";

export type Tab = "inicio" | "rota" | "ganhos" | "historico" | "perfil";
export type Phase = "coletar" | "em-rota";
export type Conn = "ok" | "reconectando" | "gps";
export type SheetId = "pagamento" | "codigo" | "problema";
export type DialogId = "devolver" | "contestar" | "sair";
export type EarnTab = "extrato" | "metas" | "multas";

export type StopStatus = {
  state: "falta" | "entregue" | "problema";
  at?: string;
  paid?: { method: "dinheiro" | "cartao"; received: number };
  incident?: IncidentType;
};

export type State = {
  logged: boolean;
  /** Só para o painel de apresentação: abre o login já num estado. */
  loginDemo: "enviando" | "invalido" | null;
  tab: Tab;
  stack: Array<{ kind: "parada"; id: string }>;
  sheet: SheetId | null;
  /** Estado forçado da folha aberta (ex.: valor menor, código errado). */
  sheetDemo: "menor" | "errado" | null;
  dialog: DialogId | null;
  contestId: string | null;
  offer: Route | null;
  /** Segundos que faltam quando a oferta abre (30 normal, 9 para ver os últimos segundos). */
  offerStart: number;
  pending: boolean;
  available: Route[];
  queued: Route | null;
  route: Route | null;
  phase: Phase;
  stops: Record<string, StopStatus>;
  conn: Conn;
  earnTab: EarnTab;
  statement: Entry[];
  goals: Goal[];
  fines: Fine[];
  history: Done[];
};

type Action =
  | { type: "patch"; patch: Partial<State> }
  | { type: "tab"; tab: Tab }
  | { type: "openStop"; id: string }
  | { type: "back" }
  | { type: "stop"; id: string; patch: Partial<StopStatus> }
  | { type: "accept"; route: Route }
  | { type: "finishRoute" }
  | { type: "returnRoute" }
  | { type: "contest"; id: string };

const freshStops = (r: Route | null): Record<string, StopStatus> => Object.fromEntries((r?.stops ?? []).map((s) => [s.id, { state: "falta" as const }]));

/** Começa no meio do dia: primeira parada já entregue, indo para a segunda. */
export const midRouteStops = (): Record<string, StopStatus> => ({ ...freshStops(activeRoute), s1: { state: "entregue", at: "11:33" } });

export const initial: State = {
  logged: false,
  loginDemo: null,
  tab: "inicio",
  stack: [],
  sheet: null,
  sheetDemo: null,
  dialog: null,
  contestId: null,
  offer: null,
  offerStart: 30,
  pending: false,
  available: availableRoutes,
  queued: null,
  route: activeRoute,
  phase: "em-rota",
  stops: midRouteStops(),
  conn: "ok",
  earnTab: "extrato",
  statement,
  goals,
  fines,
  history,
};

export { freshStops, offerRoute };

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "patch":
      return { ...s, ...a.patch };
    case "tab":
      return { ...s, tab: a.tab, stack: [], sheet: null };
    case "openStop":
      return { ...s, stack: [...s.stack, { kind: "parada", id: a.id }] };
    case "back":
      return { ...s, stack: s.stack.slice(0, -1) };
    case "stop":
      return { ...s, stops: { ...s.stops, [a.id]: { ...s.stops[a.id], ...a.patch } } };
    case "accept": {
      const available = s.available.filter((r) => r.id !== a.route.id);
      if (s.route) return { ...s, offer: null, available, queued: a.route };
      return { ...s, offer: null, available, route: a.route, phase: "coletar", stops: freshStops(a.route), tab: "rota", stack: [] };
    }
    case "finishRoute": {
      if (!s.route) return s;
      const r = s.route;
      const ok = r.stops.filter((x) => s.stops[x.id]?.state === "entregue").length;
      const done: Done[] = r.stops.map((x, i) => ({
        id: `${r.id}-${x.id}`,
        order: x.order,
        customer: x.customer.replace(/ (\w)\w+$/, " $1."),
        district: x.district,
        time: s.stops[x.id]?.at ?? "",
        day: "Hoje",
        ok: s.stops[x.id]?.state === "entregue",
        note: s.stops[x.id]?.state === "problema" ? "Não entregue · voltou para a loja" : undefined,
        
      }));
      const entry: Entry = { id: `e-${r.id}`, date: "Hoje", label: `Rota ${r.id}`, detail: `${ok} ${ok === 1 ? "entrega" : "entregas"} · ${r.km.toLocaleString("pt-BR")} km`, value: r.earnings };
      const next = s.queued;
      return {
        ...s,
        history: [...done.reverse(), ...s.history],
        statement: [entry, ...s.statement],
        route: next,
        queued: null,
        phase: "coletar",
        stops: freshStops(next),
        stack: [],
      };
    }
    case "returnRoute":
      return { ...s, route: s.queued, queued: null, phase: "coletar", stops: freshStops(s.queued), dialog: null, stack: [] };
    case "contest":
      return { ...s, dialog: null, contestId: null, fines: s.fines.map((f) => (f.id === a.id ? { ...f, status: "analise" as const, until: undefined } : f)) };
  }
}

/** Próxima parada da rota (a primeira que ainda falta). */
export function nextStop(s: Pick<State, "route" | "stops">) {
  return s.route?.stops.find((x) => s.stops[x.id]?.state === "falta") ?? null;
}

const Ctx = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function EntregadorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useEntregador() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useEntregador fora do EntregadorProvider");
  return c;
}
