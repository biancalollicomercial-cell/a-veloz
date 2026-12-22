"use client";
import { AnimatePresence, MotionConfig, motion, useDragControls } from "framer-motion";
import { History, House, Route as RouteIcon, UserRound, Wallet } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { PhoneFrame, PresenterOption as Opt, StatusBar, TabBar, ToastProvider, cn, deviceVars, ease, useFrameMode } from "@ds/components";
import { activeRoute, availableRoutes, fines, goals, history, offerRoute, statement } from "./data";
import { EarningsScreen, ContestDialog } from "./screens/EarningsScreen";
import { HistoryScreen, LogoutDialog, ProfileScreen } from "./screens/HistoryProfile";
import { HomeScreen } from "./screens/HomeScreen";
import { LoginScreen } from "./screens/LoginScreen";
import { OfferScreen } from "./screens/OfferScreen";
import { ReturnDialog, RouteScreen } from "./screens/RouteScreen";
import { ConnStrip } from "./screens/shared";
import { CodeSheet, PaymentSheet, ProblemSheet, StopScreen } from "./screens/StopScreen";
import { EntregadorProvider, freshStops, midRouteStops, nextStop, useEntregador, type State, type Tab } from "./store";

const tabs: Array<{ id: Tab; label: string; icon: typeof House }> = [
  { id: "inicio", label: "Início", icon: House },
  { id: "rota", label: "Rota", icon: RouteIcon },
  { id: "ganhos", label: "Ganhos", icon: Wallet },
  { id: "historico", label: "Histórico", icon: History },
  { id: "perfil", label: "Perfil", icon: UserRound },
];

function StackLayer({ id, isTop, onBack }: { id: string; isTop: boolean; onBack: () => void }) {
  const controls = useDragControls();
  return (
    <motion.div
      className="absolute inset-0 z-40 shadow-3"
      initial={{ x: "100%" }}
      animate={{ x: isTop ? 0 : "-25%" }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.34, ease }}
      drag={isTop ? "x" : false}
      dragControls={controls}
      dragListener={false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={{ left: 0, right: 0.9 }}
      onDragEnd={(_, info) => {
        if (info.offset.x > 110 || info.velocity.x > 600) onBack();
      }}
    >
      <StopScreen id={id} />
      {isTop && <div aria-hidden className="absolute inset-y-0 left-0 z-30 w-5 touch-none" onPointerDown={(e) => controls.start(e)} />}
    </motion.div>
  );
}

function App({ device }: { device: boolean }) {
  const { state, dispatch } = useEntregador();
  const top = state.stack[state.stack.length - 1];
  const tabIndex = tabs.findIndex((x) => x.id === state.tab);
  const lastTab = useRef(tabIndex);
  const tabDir = tabIndex === lastTab.current ? 0 : tabIndex > lastTab.current ? 1 : -1;
  useEffect(() => {
    lastTab.current = tabIndex;
  }, [tabIndex]);

  // No celular não há painel de apresentação: a primeira oferta chega sozinha alguns segundos depois de entrar.
  const offered = useRef(false);
  useEffect(() => {
    if (device || !state.logged || offered.current || state.offer) return;
    const id = setTimeout(() => {
      offered.current = true;
      dispatch({ type: "patch", patch: { offer: offerRoute, offerStart: 30 } });
    }, 9000);
    return () => clearTimeout(id);
  }, [device, state.logged, state.offer, dispatch]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !state.sheet && !state.dialog && !state.offer && state.stack.length && dispatch({ type: "back" });
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.stack.length, state.sheet, state.dialog, state.offer, dispatch]);

  const screens: Record<Tab, ReactNode> = {
    inicio: <HomeScreen />,
    rota: <RouteScreen />,
    ganhos: <EarningsScreen />,
    historico: <HistoryScreen />,
    perfil: <ProfileScreen />,
  };
  const left = state.route ? state.route.stops.filter((s) => state.stops[s.id]?.state === "falta").length : 0;
  const light = !state.logged || !!state.offer || (!top && state.tab !== "rota" && !state.sheet && !state.dialog);
  const toastOffset = state.sheet ? 150 : top ? 140 : state.conn !== "ok" ? 160 : 96;

  return (
    <ToastProvider bottomOffset={toastOffset}>
      <div className="relative h-full overflow-hidden bg-surface-base" style={deviceVars(device)}>
        {device && <StatusBar tone={light ? "light" : "dark"} />}

        {state.logged ? (
          <>
            <motion.div className="absolute inset-0" animate={{ x: top ? "-25%" : 0 }} transition={{ duration: 0.34, ease }}>
              <AnimatePresence mode="popLayout" initial={false} custom={tabDir}>
                <motion.div
                  key={state.tab}
                  custom={tabDir}
                  className="absolute inset-0"
                  variants={{ enter: (d: number) => ({ x: d * 60, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: d * -40, opacity: 0 }) }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28, ease }}
                >
                  {screens[state.tab]}
                </motion.div>
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 z-30">
                <ConnStrip />
                <TabBar items={tabs.map((x) => (x.id === "rota" && left ? { ...x, badge: left } : x))} active={state.tab} onSelect={(id) => dispatch({ type: "tab", tab: id as Tab })} />
              </div>
            </motion.div>

            <AnimatePresence>
              {top && <motion.div key="dim" aria-hidden className="pointer-events-none absolute inset-0 z-[35] bg-brand-graphite" initial={{ opacity: 0 }} animate={{ opacity: 0.18 }} exit={{ opacity: 0 }} transition={{ duration: 0.34 }} />}
            </AnimatePresence>
            <AnimatePresence initial={false}>
              {state.stack.map((e, i) => (
                <StackLayer key={`${e.id}-${i}`} id={e.id} isTop={i === state.stack.length - 1} onBack={() => dispatch({ type: "back" })} />
              ))}
            </AnimatePresence>

            <PaymentSheet />
            <CodeSheet />
            <ProblemSheet />
            <ReturnDialog />
            <ContestDialog />
            <LogoutDialog />

            <AnimatePresence>
              {state.offer && (
                <motion.div key={`offer-${state.offer.id}-${state.offerStart}`} className="absolute inset-0 z-[85]" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ duration: 0.4, ease }}>
                  <OfferScreen route={state.offer} />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <LoginScreen key={state.loginDemo ?? "padrao"} />
        )}

        {device && <div aria-hidden className={cn("pointer-events-none absolute bottom-2 left-1/2 z-[95] h-[5px] w-[134px] -translate-x-1/2 rounded-pill", state.offer ? "bg-white" : "bg-brand-graphite")} />}
      </div>
    </ToastProvider>
  );
}

type ScreenId = "login" | "inicio" | "oferta" | "rota" | "devolver" | "parada" | "pagamento" | "codigo" | "problema" | "ganhos" | "contestar" | "historico" | "perfil";

const screenList: Array<{ group: string; items: Array<[ScreenId, string]> }> = [
  { group: "Acesso", items: [["login", "1. Login"]] },
  { group: "Rotas", items: [["inicio", "2. Início"], ["oferta", "3. Nova rota!"], ["rota", "4. Rota"], ["devolver", "5. Devolver rota"], ["parada", "6. Parada"], ["pagamento", "7. Registrar pagamento"], ["codigo", "8. Código de entrega"], ["problema", "9. Problema na entrega"]] },
  { group: "Ganhos e conta", items: [["ganhos", "10. Ganhos"], ["contestar", "11. Contestar multa"], ["historico", "12. Histórico"], ["perfil", "13. Perfil"]] },
];

/** Dia de trabalho padrão: logado, rota R-218 na segunda parada, tudo conectado. */
const base: Partial<State> = {
  logged: true, loginDemo: null, stack: [], sheet: null, sheetDemo: null, dialog: null, contestId: null, offer: null, offerStart: 30,
  pending: false, available: availableRoutes, queued: null, route: activeRoute, phase: "em-rota", conn: "ok",
  statement, goals, fines, history,
};

function Presenter({ part }: { part: "telas" | "estados" }) {
  const { state, dispatch } = useEntregador();
  const set = (patch: Partial<State>) => dispatch({ type: "patch", patch });
  const top = state.stack[state.stack.length - 1];

  const current: ScreenId = !state.logged
    ? "login"
    : state.offer ? "oferta"
    : state.dialog === "devolver" ? "devolver"
    : state.dialog === "contestar" ? "contestar"
    : state.sheet === "pagamento" ? "pagamento"
    : state.sheet === "codigo" ? "codigo"
    : state.sheet === "problema" ? "problema"
    : top ? "parada"
    : state.tab;

  const day = (patch: Partial<State> = {}) => set({ ...base, stops: midRouteStops(), ...patch });
  const stop = (id: string, patch: Partial<State> = {}) => day({ tab: "rota", stack: [{ kind: "parada", id }], ...patch });

  const go = (id: ScreenId) => {
    switch (id) {
      case "login": return set({ ...base, logged: false, loginDemo: null });
      case "inicio": return day({ tab: "inicio" });
      case "oferta": return day({ tab: "inicio", offer: offerRoute, offerStart: 30 });
      case "rota": return day({ tab: "rota" });
      case "devolver": return day({ tab: "rota", dialog: "devolver" });
      case "parada": return stop("s2");
      case "pagamento": return stop("s3", { sheet: "pagamento" });
      case "codigo": return stop("s2", { sheet: "codigo" });
      case "problema": return stop("s2", { sheet: "problema" });
      case "ganhos": return day({ tab: "ganhos", earnTab: "extrato" });
      case "contestar": return day({ tab: "ganhos", earnTab: "multas", dialog: "contestar", contestId: "M-31" });
      case "historico": return day({ tab: "historico" });
      case "perfil": return day({ tab: "perfil" });
    }
  };

  const st = state.route ? state.stops : {};
  const states: ReactNode = (() => {
    switch (current) {
      case "login":
        return (
          <>
            <Opt on={!state.loginDemo} onClick={() => set({ loginDemo: null })}>Padrão</Opt>
            <Opt on={state.loginDemo === "enviando"} onClick={() => set({ loginDemo: "enviando" })}>Enviando</Opt>
            <Opt on={state.loginDemo === "invalido"} onClick={() => set({ loginDemo: "invalido" })}>Código inválido</Opt>
          </>
        );
      case "inicio":
        return (
          <>
            <Opt on={!state.pending && state.available.length > 0} onClick={() => day({ tab: "inicio" })}>Padrão (rota em andamento)</Opt>
            <Opt on={state.pending} onClick={() => day({ tab: "inicio", pending: true, route: null, stops: {} })}>Cadastro pendente (aviso)</Opt>
            <Opt on={!state.available.length} onClick={() => day({ tab: "inicio", available: [], route: null, stops: {} })}>Sem rotas</Opt>
          </>
        );
      case "oferta":
        return (
          <>
            <Opt on={state.offerStart === 30} onClick={() => set({ offer: offerRoute, offerStart: 30 })}>Padrão (30 segundos)</Opt>
            <Opt on={state.offerStart < 11} onClick={() => set({ offer: offerRoute, offerStart: 10 })}>Últimos 10 s (cor de alerta)</Opt>
          </>
        );
      case "rota":
        return (
          <>
            <Opt on={!!state.route && state.phase === "coletar"} onClick={() => day({ tab: "rota", phase: "coletar", stops: freshStops(activeRoute) })}>Coletar na loja</Opt>
            <Opt on={!!state.route && state.phase === "em-rota" && state.conn === "ok"} onClick={() => day({ tab: "rota" })}>Em rota</Opt>
            <Opt on={!state.route} onClick={() => day({ tab: "rota", route: null, stops: {} })}>Nenhuma rota</Opt>
            <Opt on={!!state.route && state.conn === "gps"} onClick={() => day({ tab: "rota", conn: "gps" })}>Localização negada (aviso)</Opt>
          </>
        );
      case "devolver":
        return <p className="px-3 text-[15px] text-text-secondary">Escreva um motivo para liberar o botão. O aviso de multa fica sempre visível.</p>;
      case "parada": {
        const id = top?.id;
        return (
          <>
            <Opt on={id === "s2" && state.phase === "em-rota"} onClick={() => stop("s2")}>Padrão (próxima parada)</Opt>
            <Opt on={state.phase === "coletar"} onClick={() => stop("s2", { phase: "coletar", stops: freshStops(activeRoute) })}>Rota ainda não iniciada</Opt>
            <Opt on={id === "s1"} onClick={() => stop("s1")}>Já entregue (horário)</Opt>
            <Opt on={id === "s3" && !!st.s3?.paid} onClick={() => stop("s3", { stops: { ...midRouteStops(), s2: { state: "entregue", at: "11:51" }, s3: { state: "falta", paid: { method: "dinheiro", received: 100 } } } })}>Pagamento registrado</Opt>
          </>
        );
      }
      case "pagamento":
        return (
          <>
            <Opt on={state.sheetDemo !== "menor"} onClick={() => set({ sheetDemo: null })}>Padrão (dinheiro, com troco)</Opt>
            <Opt on={state.sheetDemo === "menor"} onClick={() => set({ sheetDemo: "menor" })}>Valor menor que o total</Opt>
          </>
        );
      case "codigo":
        return (
          <>
            <Opt on={state.sheetDemo !== "errado"} onClick={() => set({ sheetDemo: null })}>Padrão</Opt>
            <Opt on={state.sheetDemo === "errado"} onClick={() => set({ sheetDemo: "errado" })}>Código errado</Opt>
          </>
        );
      case "problema":
        return <p className="px-3 text-[15px] text-text-secondary">Escolha o tipo para liberar “Não foi possível entregar”. Acidente mostra um aviso a mais.</p>;
      case "ganhos":
        return (
          <>
            <Opt on={state.earnTab === "extrato" && state.statement.length > 0} onClick={() => set({ earnTab: "extrato", statement })}>Extrato</Opt>
            <Opt on={state.earnTab === "metas" && state.goals.length > 0} onClick={() => set({ earnTab: "metas", goals })}>Metas</Opt>
            <Opt on={state.earnTab === "multas" && state.fines.length > 0} onClick={() => set({ earnTab: "multas", fines })}>Multas (contestação e decisão)</Opt>
            <Opt on={state.earnTab === "extrato" && !state.statement.length} onClick={() => set({ earnTab: "extrato", statement: [] })}>Sem lançamentos</Opt>
            <Opt on={state.earnTab === "metas" && !state.goals.length} onClick={() => set({ earnTab: "metas", goals: [] })}>Nenhuma meta</Opt>
            <Opt on={state.earnTab === "multas" && !state.fines.length} onClick={() => set({ earnTab: "multas", fines: [] })}>Nenhuma multa</Opt>
          </>
        );
      case "contestar":
        return <p className="px-3 text-[15px] text-text-secondary">O botão só libera com 10 caracteres ou mais; a conta aparece embaixo do campo.</p>;
      case "historico":
        return (
          <>
            <Opt on={state.history.length > 0} onClick={() => set({ history })}>Padrão</Opt>
            <Opt on={!state.history.length} onClick={() => set({ history: [] })}>Nenhuma entrega</Opt>
          </>
        );
      case "perfil":
        return (
          <>
            <Opt on={state.conn === "ok"} onClick={() => set({ conn: "ok" })}>Padrão</Opt>
            <Opt on={state.conn === "reconectando"} onClick={() => set({ conn: "reconectando" })}>Reconectando</Opt>
            <Opt on={state.conn === "gps"} onClick={() => set({ conn: "gps" })}>GPS desligado / permissão negada</Opt>
          </>
        );
    }
  })();

  if (part === "telas")
    return (
      <nav aria-label="Telas do app" className="flex flex-col gap-5">
        {screenList.map((g) => (
          <div key={g.group}>
            <h2 className="text-[15px] font-extrabold text-text-primary">{g.group}</h2>
            <div className="mt-1 flex flex-col gap-0.5">
              {g.items.map(([id, label]) => (
                <Opt key={id} on={current === id} onClick={() => go(id)}>{label}</Opt>
              ))}
            </div>
          </div>
        ))}
      </nav>
    );

  const next = nextStop(state);
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-[17px] font-extrabold text-text-primary">Estados desta tela</h2>
        <div className="mt-2 flex flex-col gap-0.5">{states}</div>
      </div>
      <p className="text-[13px] leading-[18px] text-text-secondary">
        Dados fictícios. Código de entrada: 123456.{next ? ` Código de entrega da próxima parada: ${next.code}.` : ""} O pedido 4829 é o mesmo que a Marina acompanha no app do cliente. Nada aqui fala com sistemas reais.
      </p>
    </div>
  );
}

export function EntregadorPrototype() {
  const frame = useFrameMode();
  return (
    <MotionConfig reducedMotion="user">
      <EntregadorProvider>
        {frame === null ? null : frame ? (
          <div className="flex min-h-dvh items-start justify-center gap-12 bg-surface-sunken px-10 py-10">
            <aside className="w-[260px] shrink-0 self-start pt-10">
              <a href="/" className="text-[15px] font-bold text-text-secondary underline underline-offset-4 hover:text-text-primary">
                Todos os produtos
              </a>
              <h1 className="mt-6 font-display-italic text-[34px] font-black leading-[36px]">App do entregador</h1>
              <p className="mt-2 text-[15px] leading-[21px] text-text-secondary">iPhone 15 · 393 × 852 · as 13 telas do inventário, navegáveis.</p>
              <div className="mt-6">
                <Presenter part="telas" />
              </div>
            </aside>
            <PhoneFrame>
              <App device />
            </PhoneFrame>
            <aside className="w-[260px] shrink-0 self-start pt-10">
              <Presenter part="estados" />
              <p className="mt-6 text-[15px] leading-[21px] text-text-secondary">Dá para fazer o dia inteiro: aceitar a rota, coletar, cobrar em dinheiro com troco, confirmar com o código e ver o ganho entrar no extrato.</p>
            </aside>
          </div>
        ) : (
          <div className="h-dvh w-full">
            <App device={false} />
          </div>
        )}
      </EntregadorProvider>
    </MotionConfig>
  );
}
