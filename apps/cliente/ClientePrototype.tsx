"use client";
import { AnimatePresence, MotionConfig, motion, useDragControls } from "framer-motion";
import { BatteryFull, House, LayoutGrid, Receipt, ShoppingCart, Signal, UserRound, Wifi } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Dialog, TabBar, ToastProvider, cn, ease, useToast } from "@ds/components";
import { demoOrders, products, type Order } from "./data";
import { ContactSheet } from "./screens/AuthSheets";
import { AuthScreen } from "./screens/AuthScreen";
import { OnboardingScreen } from "./screens/OnboardingScreen";
import { CartScreen } from "./screens/CartScreen";
import { CategoriesScreen } from "./screens/CategoriesScreen";
import { CheckoutSheet } from "./screens/CheckoutSheet";
import { ConfirmationSheet } from "./screens/ConfirmationSheet";
import { FavoritesScreen } from "./screens/FavoritesScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { OrderScreen } from "./screens/OrderScreen";
import { OrdersScreen } from "./screens/OrdersScreen";
import { ProductScreen } from "./screens/ProductScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { FiltersSheet, SearchScreen } from "./screens/SearchScreen";
import { SplashScreen } from "./screens/SplashScreen";
import { ClienteProvider, initialCart, initialFavorites, totals, useCliente, type Entry, type SearchState, type Tab } from "./store";

const tabs: Array<{ id: Tab; label: string; icon: typeof House }> = [
  { id: "home", label: "Home", icon: House },
  { id: "categorias", label: "Categorias", icon: LayoutGrid },
  { id: "carrinho", label: "Carrinho", icon: ShoppingCart },
  { id: "pedidos", label: "Pedidos", icon: Receipt },
  { id: "perfil", label: "Perfil", icon: UserRound },
];

function StatusBar({ tone }: { tone: "light" | "dark" }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 z-[92] flex h-[54px] items-center justify-between px-8 pt-1 text-[17px] font-bold", tone === "light" ? "text-white" : "text-brand-graphite")}>
      <span className="w-14 text-center font-sans tracking-tight">9:41</span>
      <span className="flex items-center gap-1.5">
        <Signal className="size-[17px]" strokeWidth={2.5} />
        <Wifi className="size-[17px]" strokeWidth={2.5} />
        <BatteryFull className="size-6" strokeWidth={1.8} />
      </span>
    </div>
  );
}

/** Tela empilhada. Voltar pelo botão, pelo Esc ou arrastando a partir da borda esquerda. */
function StackLayer({ entry, isTop, onBack }: { entry: Entry; isTop: boolean; onBack: () => void }) {
  const controls = useDragControls();
  const { state } = useCliente();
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
      {entry.kind === "produto" && <ProductScreen id={entry.id} />}
      {entry.kind === "busca" && <SearchScreen />}
      {entry.kind === "favoritos" && <FavoritesScreen />}
      {entry.kind === "pedido" && <OrderScreen id={entry.id} />}
      {entry.kind === "auth" && <AuthScreen key={`${entry.mode}-${state.authDemo ?? "padrao"}`} mode={entry.mode} />}
      {isTop && <div aria-hidden className="absolute inset-y-0 left-0 z-30 w-5 touch-none" onPointerDown={(e) => controls.start(e)} />}
    </motion.div>
  );
}

/** Diálogo de sair: precisa do toast, por isso fica dentro do provedor. */
function LogoutDialog() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  return (
    <Dialog
      open={state.dialog === "sair"}
      onClose={() => dispatch({ type: "dialog", dialog: null })}
      title="Sair da conta?"
      confirmLabel="Sair"
      destructive
      onConfirm={() => {
        dispatch({ type: "logout" });
        toast({ message: "Você saiu. O carrinho continua aqui.", duration: 2400 });
      }}
    >
      Seus pedidos e favoritos ficam guardados. Para ver de novo, é só entrar com o mesmo e-mail ou telefone.
    </Dialog>
  );
}

/** O app em si, do tamanho de um iPhone 15. */
function App({ device }: { device: boolean }) {
  const { state, dispatch } = useCliente();
  const t = totals(state.cart, state.coupon);
  const top = state.stack[state.stack.length - 1];
  const tabIndex = tabs.findIndex((x) => x.id === state.tab);
  const lastTab = useRef(tabIndex);
  const tabDir = tabIndex === lastTab.current ? 0 : tabIndex > lastTab.current ? 1 : -1;
  useEffect(() => {
    lastTab.current = tabIndex;
  }, [tabIndex]);

  // Abertura: some sozinha depois de um instante.
  useEffect(() => {
    if (!state.splash) return;
    const id = setTimeout(() => dispatch({ type: "splash", value: false }), 2300);
    return () => clearTimeout(id);
  }, [state.splash, dispatch]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !state.sheet && !state.dialog && !state.onboarding && state.stack.length && dispatch({ type: "back" });
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.stack.length, state.sheet, state.dialog, dispatch]);

  const tabScreen: Record<Tab, ReactNode> = {
    home: <HomeScreen />,
    categorias: <CategoriesScreen />,
    carrinho: <CartScreen />,
    pedidos: <OrdersScreen />,
    perfil: <ProfileScreen />,
  };
  const statusTone =
    state.splash || (state.onboarding ? state.onboardingDark : top?.kind === "auth" || (!top && state.tab !== "carrinho" && !state.sheet && !state.dialog)) ? "light" : "dark";
  const toastOffset = state.sheet ? 150 : top ? (top.kind === "produto" ? 128 : 40) : state.tab === "carrinho" && t.count ? 172 : 96;

  return (
    <ToastProvider bottomOffset={toastOffset}>
      <div
        className="relative h-full overflow-hidden bg-surface-base"
        style={
          (device
            ? { "--top-inset": "59px", "--safe-top": "54px", "--bottom-inset": "34px", "--tab-bottom": "22px" }
            : {
                "--top-inset": "calc(env(safe-area-inset-top, 0px) + 16px)",
                "--safe-top": "env(safe-area-inset-top, 0px)",
                "--bottom-inset": "max(env(safe-area-inset-bottom, 0px), 16px)",
                "--tab-bottom": "max(env(safe-area-inset-bottom, 0px), 8px)",
              }) as CSSProperties
        }
      >
        {/* Barra de status e indicador de início só existem na moldura; no celular real, o próprio aparelho desenha os dele. */}
        {device && <StatusBar tone={statusTone} />}
        {/* Abas: a de baixo recua um pouco quando uma tela abre por cima (como no iOS). */}
        <motion.div className="absolute inset-0" animate={{ x: top ? "-25%" : 0 }} transition={{ duration: 0.34, ease }}>
          <AnimatePresence mode="popLayout" initial={false} custom={tabDir}>
            <motion.div
              key={state.tab}
              custom={tabDir}
              className="absolute inset-0"
              variants={{
                enter: (d: number) => ({ x: d * 60, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (d: number) => ({ x: d * -40, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease }}
            >
              {tabScreen[state.tab]}
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 z-30">
            <TabBar
              items={tabs.map((x) => (x.id === "carrinho" ? { ...x, badge: t.count } : x))}
              active={state.tab}
              onSelect={(id) => dispatch({ type: "tab", tab: id as Tab })}
            />
          </div>
        </motion.div>

        <AnimatePresence>
          {top && <motion.div key="dim" aria-hidden className="pointer-events-none absolute inset-0 z-[35] bg-brand-graphite" initial={{ opacity: 0 }} animate={{ opacity: 0.18 }} exit={{ opacity: 0 }} transition={{ duration: 0.34 }} />}
        </AnimatePresence>
        {/* Pilha de telas */}
        <AnimatePresence initial={false}>
          {state.stack.map((entry, i) => (
            <StackLayer key={`${entry.kind}-${"id" in entry ? entry.id : ""}-${i}`} entry={entry} isTop={i === state.stack.length - 1} onBack={() => dispatch({ type: "back" })} />
          ))}
        </AnimatePresence>

        {/* Folhas e diálogo */}
        <FiltersSheet />
        <CheckoutSheet />
        <ConfirmationSheet />
        <ContactSheet />
        <LogoutDialog />

        <AnimatePresence>
          {state.onboarding && !state.splash && (
            <motion.div key="onb" className="absolute inset-0 z-[85]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.35, ease }}>
              <OnboardingScreen />
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {state.splash && (
            <motion.div key="splash" className="absolute inset-0 z-[90]" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              <SplashScreen />
            </motion.div>
          )}
        </AnimatePresence>
        {device && <div aria-hidden className={cn("pointer-events-none absolute bottom-2 left-1/2 z-[95] h-[5px] w-[134px] -translate-x-1/2 rounded-pill", state.splash ? "bg-white" : "bg-brand-graphite")} />}
      </div>
    </ToastProvider>
  );
}

type ScreenId =
  | "splash" | "home" | "categorias" | "busca" | "filtros" | "produto" | "carrinho" | "checkout" | "confirmacao"
  | "pedidos" | "pedido" | "perfil" | "favoritos" | "entrar" | "contato" | "sair" | "onboarding" | "criar";

const screenList: Array<{ group: string; items: Array<[ScreenId, string]> }> = [
  { group: "Entrada e navegação", items: [["splash", "1. Splash"], ["onboarding", "Onboarding (novo)"], ["home", "2. Home"], ["categorias", "3. Categorias"], ["busca", "4. Busca"], ["filtros", "5. Filtros da busca"]] },
  { group: "Produto e compra", items: [["produto", "6. Detalhe do produto"], ["carrinho", "7. Carrinho"], ["checkout", "8. Finalizar compra"], ["confirmacao", "9. Pedido confirmado / Pix"]] },
  { group: "Pedidos", items: [["pedidos", "10. Meus pedidos"], ["pedido", "11. Acompanhar pedido"]] },
  { group: "Conta", items: [["perfil", "12. Perfil"], ["favoritos", "13. Favoritos"], ["entrar", "14. Entrar"], ["criar", "Criar conta (novo)"], ["contato", "15. Adicionar e-mail / telefone"], ["sair", "16. Sair da conta?"]] },
];

/** Pedido de exemplo para a confirmação e o Pix. */
const pixOrder: Order = {
  id: "4831", date: "Hoje, agora", mode: "entrega", status: "aguardando", payment: "pix", fee: 9.9, when: "Chega em até 1 hora",
  items: [{ id: "arroz", qty: 1 }, { id: "cafe", qty: 1 }, { id: "leite", qty: 2 }], times: [], chat: "aberto", ifMissing: "trocar",
};

/** Painel de apresentação: pular entre as 16 telas e forçar cada estado do inventário. */
function Presenter({ part }: { part: "telas" | "estados" }) {
  const { state, dispatch } = useCliente();
  const top = state.stack[state.stack.length - 1];
  const current: ScreenId = state.splash
    ? "splash"
    : state.onboarding
      ? "onboarding"
    : top?.kind === "auth"
      ? (top.mode === "entrar" ? "entrar" : "criar")
    : state.dialog === "sair"
      ? "sair"
      : state.sheet === "filtros" ? "filtros"
      : state.sheet === "checkout" ? "checkout"
      : state.sheet === "confirmacao" ? "confirmacao"
      : state.sheet === "contato" ? "contato"
      : top?.kind === "produto" ? "produto"
      : top?.kind === "busca" ? "busca"
      : top?.kind === "favoritos" ? "favoritos"
      : top?.kind === "pedido" ? "pedido"
      : state.tab === "home" ? "home" : state.tab;

  const clean = (tab: Tab) => {
    dispatch({ type: "dialog", dialog: null });
    dispatch({ type: "onboarding", value: false });
    dispatch({ type: "tab", tab });
  };
  const push = (entry: Entry, tab: Tab) => {
    clean(tab);
    dispatch({ type: "push", entry });
  };
  const login = () => !state.user && dispatch({ type: "login" });
  const withPixOrder = (status: Order["status"] = "aguardando") => {
    dispatch({ type: "setOrders", orders: [{ ...pixOrder, status }, ...state.orders.filter((o) => o.id !== pixOrder.id)] });
    dispatch({ type: "lastOrder", id: pixOrder.id });
  };
  const search = (patch: Partial<SearchState>) => {
    dispatch({ type: "searchReset" });
    dispatch({ type: "search", patch });
  };

  const go = (id: ScreenId) => {
    switch (id) {
      case "splash": clean("home"); dispatch({ type: "onboarding", value: true }); dispatch({ type: "splash", value: true }); return;
      case "home": clean("home"); return;
      case "categorias": dispatch({ type: "catQuery", value: "" }); clean("categorias"); return;
      case "busca": search({}); push({ kind: "busca" }, "categorias"); return;
      case "filtros": search({ query: "integral", committed: "integral" }); push({ kind: "busca" }, "categorias"); dispatch({ type: "sheet", sheet: "filtros" }); return;
      case "produto": push({ kind: "produto", id: "arroz" }, "home"); return;
      case "carrinho": clean("carrinho"); return;
      case "checkout": login(); dispatch({ type: "checkoutView", value: "normal" }); if (!Object.keys(state.cart).length) dispatch({ type: "fillCart", cart: initialCart }); clean("carrinho"); dispatch({ type: "sheet", sheet: "checkout" }); return;
      case "confirmacao": withPixOrder(); dispatch({ type: "pixView", value: "aguardando" }); clean("carrinho"); dispatch({ type: "sheet", sheet: "confirmacao" }); return;
      case "pedidos": login(); if (!state.orders.length) dispatch({ type: "setOrders", orders: demoOrders }); clean("pedidos"); return;
      case "pedido": login(); dispatch({ type: "setOrders", orders: demoOrders }); push({ kind: "pedido", id: "4829" }, "pedidos"); return;
      case "perfil": clean("perfil"); return;
      case "favoritos": push({ kind: "favoritos" }, "perfil"); return;
      case "entrar": dispatch({ type: "logout" }); dispatch({ type: "authDemo", value: null }); clean("perfil"); dispatch({ type: "openAuth", mode: "entrar" }); return;
      case "criar": dispatch({ type: "logout" }); dispatch({ type: "authDemo", value: null }); clean("perfil"); dispatch({ type: "openAuth", mode: "criar" }); return;
      case "onboarding": clean("home"); dispatch({ type: "onboarding", value: true }); return;
      case "contato": login(); dispatch({ type: "user", patch: { phone: null } }); dispatch({ type: "contactKind", kind: "phone" }); clean("perfil"); dispatch({ type: "sheet", sheet: "contato" }); return;
      case "sair": login(); clean("perfil"); dispatch({ type: "dialog", dialog: "sair" }); return;
    }
  };

  const Opt = ({ on, onClick, children }: { on?: boolean; onClick: () => void; children: ReactNode }) => (
    <button type="button" onClick={onClick} aria-pressed={on} className={cn("flex min-h-10 w-full items-center rounded-sm px-3 text-left text-[15px] transition-colors", on ? "bg-brand-graphite font-bold text-white" : "text-text-primary hover:bg-surface-sunken")}>
      {children}
    </button>
  );
  const h = state.home;
  const homeState = h.committed === "kiwi" ? "sem" : h.category === "limpeza" && h.price === "acima30" ? "filtros" : h.suggesting && h.query ? "sugestoes" : "normal";
  const t = totals(state.cart, state.coupon);
  const s = state.search;
  const searchState = s.error ? "erro" : s.committed === null && s.category === "todas" ? "antes" : s.committed === "kiwi" ? "nenhum" : "resultados";
  const order = top?.kind === "pedido" ? state.orders.find((o) => o.id === top.id) : undefined;
  const lastOrder = state.orders.find((o) => o.id === state.lastOrder);
  const openOrder = (oid: string, patch?: Partial<Order>) => {
    login();
    const base = oid === pixOrder.id ? pixOrder : demoOrders.find((o) => o.id === oid)!;
    dispatch({ type: "setOrders", orders: [{ ...base, ...patch }, ...state.orders.filter((o) => o.id !== oid)] });
    push({ kind: "pedido", id: oid }, "pedidos");
  };

  const states: ReactNode = (() => {
    switch (current) {
      case "splash":
        return <Opt on onClick={() => dispatch({ type: "splash", value: true })}>Carregando (ver de novo)</Opt>;
      case "home":
        return (
          <>
            <Opt on={homeState === "normal"} onClick={() => dispatch({ type: "homeReset" })}>Padrão</Opt>
            <Opt on={homeState === "sugestoes"} onClick={() => dispatch({ type: "home", patch: { query: "caf", committed: "", suggesting: true, category: "todas", price: "todos" } })}>Buscando sugestões</Opt>
            <Opt on={homeState === "sem"} onClick={() => dispatch({ type: "home", patch: { query: "kiwi", committed: "kiwi", suggesting: false, category: "todas", price: "todos" } })}>Sem resultado na busca</Opt>
            <Opt on={homeState === "filtros"} onClick={() => dispatch({ type: "home", patch: { query: "", committed: "", suggesting: false, category: "limpeza", price: "acima30" } })}>Nenhum produto com os filtros</Opt>
          </>
        );
      case "categorias":
        return (
          <>
            <Opt on={!state.catQuery} onClick={() => dispatch({ type: "catQuery", value: "" })}>Padrão</Opt>
            <Opt on={state.catQuery === "pa"} onClick={() => dispatch({ type: "catQuery", value: "pa" })}>Busca dentro da aba</Opt>
            <Opt on={state.catQuery === "kiwi"} onClick={() => dispatch({ type: "catQuery", value: "kiwi" })}>Nada encontrado</Opt>
          </>
        );
      case "busca":
        return (
          <>
            <Opt on={searchState === "antes"} onClick={() => search({})}>Antes de buscar (recentes)</Opt>
            <Opt on={searchState === "resultados"} onClick={() => search({ query: "integral", committed: "integral" })}>Com resultados</Opt>
            <Opt on={searchState === "nenhum"} onClick={() => search({ query: "kiwi", committed: "kiwi" })}>Nenhum resultado</Opt>
            <Opt on={searchState === "erro"} onClick={() => search({ query: "integral", committed: "integral", error: true })}>Erro com “Tentar novamente”</Opt>
          </>
        );
      case "filtros":
        return <p className="px-3 text-[15px] text-text-secondary">Escolha preço e categoria; o botão mostra quantos produtos vêm.</p>;
      case "produto":
        return (
          <>
            <Opt on={state.productView === "normal"} onClick={() => dispatch({ type: "productView", value: "normal" })}>Padrão</Opt>
            <Opt on={state.productView === "carregando"} onClick={() => dispatch({ type: "productView", value: "carregando" })}>Carregando</Opt>
            <Opt on={state.productView === "erro"} onClick={() => dispatch({ type: "productView", value: "erro" })}>Erro ao carregar</Opt>
          </>
        );
      case "carrinho":
        return (
          <>
            <Opt on={!!t.count && !t.freeShipping && !state.offline} onClick={() => { dispatch({ type: "offline", value: false }); dispatch({ type: "fillCart", cart: initialCart }); }}>Com itens</Opt>
            <Opt on={!t.count} onClick={() => { dispatch({ type: "offline", value: false }); dispatch({ type: "fillCart", cart: {} }); }}>Carrinho vazio</Opt>
            <Opt on={t.freeShipping && !state.offline} onClick={() => { dispatch({ type: "offline", value: false }); dispatch({ type: "fillCart", cart: { arroz: 2, cafe: 2, patinho: 1, ovos: 1, leite: 2 } }); }}>Frete grátis atingido</Opt>
            <Opt on={state.offline} onClick={() => { if (!t.count) dispatch({ type: "fillCart", cart: initialCart }); dispatch({ type: "offline", value: !state.offline }); }}>Sem conexão (valores estimados)</Opt>
          </>
        );
      case "checkout": {
        const v = (value: typeof state.checkoutView, logged = true) => {
          if (logged) login();
          else dispatch({ type: "logout" });
          dispatch({ type: "checkoutView", value });
        };
        return (
          <>
            <Opt on={!!state.user && state.checkoutView === "normal"} onClick={() => v("normal")}>Padrão</Opt>
            <Opt on={!!state.user && state.checkoutView === "carregando"} onClick={() => v("carregando")}>Carregando opções</Opt>
            <Opt on={!!state.user && state.checkoutView === "semHorarios"} onClick={() => v("semHorarios")}>Sem horários disponíveis</Opt>
            <Opt on={!!state.user && state.checkoutView === "semCep"} onClick={() => v("semCep")}>Sem CEP (só retirada)</Opt>
            <Opt on={!state.user} onClick={() => v("normal", false)}>Não logado</Opt>
            <Opt on={!!state.user && state.checkoutView === "cpfInvalido"} onClick={() => v("cpfInvalido")}>CPF inválido</Opt>
          </>
        );
      }
      case "confirmacao":
        return (
          <>
            <Opt on={lastOrder?.payment === "pix" && state.pixView === "aguardando"} onClick={() => { withPixOrder(); dispatch({ type: "pixView", value: "aguardando" }); }}>Aguardando pagamento</Opt>
            <Opt on={lastOrder?.payment === "pix" && state.pixView === "indisponivel"} onClick={() => { withPixOrder(); dispatch({ type: "pixView", value: "indisponivel" }); }}>Pix indisponível</Opt>
            <Opt on={state.pixView === "pago"} onClick={() => { withPixOrder("pago"); dispatch({ type: "pixView", value: "pago" }); }}>Pago</Opt>
          </>
        );
      case "pedidos":
        return (
          <>
            <Opt on={!!state.user && state.orders.length > 0} onClick={() => { login(); dispatch({ type: "setOrders", orders: demoOrders }); }}>Com pedidos (status com cor própria)</Opt>
            <Opt on={!state.user} onClick={() => dispatch({ type: "logout" })}>Não logado</Opt>
            <Opt on={!!state.user && state.orders.length === 0} onClick={() => { login(); dispatch({ type: "setOrders", orders: [] }); }}>Nenhum pedido</Opt>
          </>
        );
      case "pedido":
        return (
          <>
            <Opt on={order?.id === "4829"} onClick={() => openOrder("4829")}>Saiu para entrega (rota ao vivo)</Opt>
            <Opt on={order?.id === "4827"} onClick={() => openOrder("4827")}>Preparando, com item em falta</Opt>
            <Opt on={order?.id === "4831"} onClick={() => openOrder("4831")}>Aguardando pagamento</Opt>
            <Opt on={order?.id === "4812"} onClick={() => openOrder("4812")}>Pronto para retirar no balcão</Opt>
            <Opt on={order?.id === "4790"} onClick={() => openOrder("4790")}>Entregue, com troca e chat encerrado</Opt>
            <Opt on={order?.id === "4755"} onClick={() => openOrder("4755")}>Cancelado</Opt>
          </>
        );
      case "perfil":
        return (
          <>
            <Opt on={!!state.user} onClick={login}>Logado</Opt>
            <Opt on={!state.user} onClick={() => dispatch({ type: "logout" })}>Visitante</Opt>
          </>
        );
      case "favoritos":
        return (
          <>
            <Opt on={state.favorites.length > 0} onClick={() => dispatch({ type: "setFavorites", ids: initialFavorites })}>Com favoritos</Opt>
            <Opt on={state.favorites.length === 0} onClick={() => dispatch({ type: "setFavorites", ids: [] })}>Nenhum favorito</Opt>
          </>
        );
      case "onboarding":
        return <Opt on onClick={() => dispatch({ type: "onboarding", value: true })}>Três páginas (arraste ou toque em Próximo)</Opt>;
      case "entrar":
        return (
          <>
            <Opt on={!state.authDemo} onClick={() => dispatch({ type: "authDemo", value: null })}>Padrão</Opt>
            <Opt on={state.authDemo === "enviando"} onClick={() => dispatch({ type: "authDemo", value: "enviando" })}>Enviando código</Opt>
            <Opt on={state.authDemo === "invalido"} onClick={() => dispatch({ type: "authDemo", value: "invalido" })}>Código inválido</Opt>
          </>
        );
      case "criar":
        return (
          <>
            <Opt on={!state.authDemo} onClick={() => dispatch({ type: "authDemo", value: null })}>Padrão</Opt>
            <Opt on={state.authDemo === "erros"} onClick={() => dispatch({ type: "authDemo", value: "erros" })}>Campos com erro</Opt>
            <Opt on={state.authDemo === "criada"} onClick={() => dispatch({ type: "authDemo", value: "criada" })}>Conta criada</Opt>
          </>
        );
      case "contato":
        return (
          <>
            <Opt on={state.contactKind === "phone"} onClick={() => { dispatch({ type: "sheet", sheet: null }); dispatch({ type: "contactKind", kind: "phone" }); setTimeout(() => dispatch({ type: "sheet", sheet: "contato" }), 30); }}>Telefone</Opt>
            <Opt on={state.contactKind === "email"} onClick={() => { dispatch({ type: "sheet", sheet: null }); dispatch({ type: "contactKind", kind: "email" }); setTimeout(() => dispatch({ type: "sheet", sheet: "contato" }), 30); }}>E-mail</Opt>
          </>
        );
      case "sair":
        return <Opt on onClick={() => dispatch({ type: "dialog", dialog: "sair" })}>Confirmação de saída</Opt>;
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

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-[17px] font-extrabold text-text-primary">Estados desta tela</h2>
        <div className="mt-2 flex flex-col gap-0.5">{states}</div>
      </div>
      <p className="text-[13px] leading-[18px] text-text-secondary">
        Dados fictícios: {products.length} produtos, pedidos, nomes e endereços inventados. Código de entrada no protótipo: 123456. Nada aqui fala com sistemas reais.
      </p>
    </div>
  );
}

export function ClientePrototype() {
  const [frame, setFrame] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const set = () => setFrame(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ClienteProvider>
        {frame === null ? null : frame ? (
          <div className="flex min-h-dvh items-start justify-center gap-12 bg-surface-sunken px-10 py-10">
            <aside className="w-[260px] shrink-0 self-start pt-10">
              <a href="/" className="text-[15px] font-bold text-text-secondary underline underline-offset-4 hover:text-text-primary">
                Todos os produtos
              </a>
              <h1 className="mt-6 font-display-italic text-[34px] font-black leading-[36px]">App do cliente</h1>
              <p className="mt-2 text-[15px] leading-[21px] text-text-secondary">iPhone 15 · 393 × 852 · as 16 telas do inventário, navegáveis.</p>
              <div className="mt-6">
                <Presenter part="telas" />
              </div>
            </aside>
            <div className="relative shrink-0 rounded-[64px] bg-brand-graphite p-[11px] shadow-[0_40px_80px_-20px_rgba(23,19,19,0.45)]">
              <div className="relative isolate h-[852px] w-[393px] overflow-hidden rounded-[53px] [clip-path:inset(0_round_53px)]">
                <App device />
                <div aria-hidden className="pointer-events-none absolute left-1/2 top-[11px] z-[100] h-[37px] w-[126px] -translate-x-1/2 rounded-pill bg-black" />
              </div>
            </div>
            <aside className="w-[260px] shrink-0 self-start pt-10">
              <Presenter part="estados" />
              <p className="mt-6 text-[15px] leading-[21px] text-text-secondary">Dá para usar como um app de verdade: comprar, pagar o Pix, acompanhar o pedido, entrar e sair. No celular, abra o mesmo link e o app ocupa a tela toda.</p>
            </aside>
          </div>
        ) : (
          <div className="h-dvh w-full">
            <App device={false} />
          </div>
        )}
      </ClienteProvider>
    </MotionConfig>
  );
}
