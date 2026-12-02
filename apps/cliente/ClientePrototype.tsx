"use client";
import { AnimatePresence, MotionConfig, motion, useDragControls } from "framer-motion";
import { BatteryFull, House, LayoutGrid, Receipt, ShoppingCart, Signal, UserRound, Wifi } from "lucide-react";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { EmptyState, TabBar, ToastProvider, cn, ease, type MascotPose } from "@ds/components";
import { products } from "./data";
import { CartScreen } from "./screens/CartScreen";
import { HomeScreen } from "./screens/HomeScreen";
import { ProductScreen } from "./screens/ProductScreen";
import { ClienteProvider, initialCart, totals, useCliente, type Tab } from "./store";

const tabs: Array<{ id: Tab; label: string; icon: typeof House }> = [
  { id: "home", label: "Home", icon: House },
  { id: "categorias", label: "Categorias", icon: LayoutGrid },
  { id: "carrinho", label: "Carrinho", icon: ShoppingCart },
  { id: "pedidos", label: "Pedidos", icon: Receipt },
  { id: "perfil", label: "Perfil", icon: UserRound },
];

function StatusBar({ tone }: { tone: "light" | "dark" }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-x-0 top-0 z-50 flex h-[54px] items-center justify-between px-8 pt-1 text-[17px] font-bold", tone === "light" ? "text-white" : "text-brand-graphite")}>
      <span className="w-14 text-center font-sans tracking-tight">9:41</span>
      <span className="flex items-center gap-1.5">
        <Signal className="size-[17px]" strokeWidth={2.5} />
        <Wifi className="size-[17px]" strokeWidth={2.5} />
        <BatteryFull className="size-6" strokeWidth={1.8} />
      </span>
    </div>
  );
}

function LaterTab({ title, pose }: { title: string; pose: MascotPose }) {
  return (
    <div className="flex h-full flex-col bg-surface-base pt-[var(--top-inset)]">
      <h1 className="px-4 pt-2 font-display-italic text-[34px] font-extrabold leading-10">{title}</h1>
      <div className="flex flex-1 items-center pb-24">
        <EmptyState pose={pose} title="Esta tela vem na próxima etapa.">
          Nesta primeira validação, navegue por Home, Detalhe do produto e Carrinho.
        </EmptyState>
      </div>
    </div>
  );
}

/** Tela empilhada. Voltar pelo botão, pelo Esc ou arrastando a partir da borda esquerda. */
function ProductLayer({ id, isTop, onBack }: { id: string; isTop: boolean; onBack: () => void }) {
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
      <ProductScreen id={id} />
      {isTop && <div aria-hidden className="absolute inset-y-0 left-0 z-30 w-5 touch-none" onPointerDown={(e) => controls.start(e)} />}
    </motion.div>
  );
}

/** O app em si, do tamanho de um iPhone 15. */
function App({ device }: { device: boolean }) {
  const { state, dispatch } = useCliente();
  const t = totals(state.cart, state.coupon);
  const top = state.stack[state.stack.length - 1];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && state.stack.length && dispatch({ type: "back" });
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state.stack.length, dispatch]);

  const tabScreen: Record<Tab, ReactNode> = {
    home: <HomeScreen />,
    categorias: <LaterTab title="Categorias" pose="espiando" />,
    carrinho: <CartScreen />,
    pedidos: <LaterTab title="Pedidos" pose="entrega" />,
    perfil: <LaterTab title="Perfil" pose="apresentando" />,
  };
  const statusTone = !top && state.tab === "home" ? "light" : "dark";
  const toastOffset = top ? 128 : state.tab === "carrinho" && t.count ? 172 : 96;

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
        {/* Abas: a de baixo recua um pouco quando um produto abre por cima (como no iOS). */}
        <motion.div
          className="absolute inset-0"
          animate={{ x: top ? "-25%" : 0 }}
          transition={{ duration: 0.34, ease }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={state.tab} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.14 }}>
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
        {/* Pilha de produtos */}
        <AnimatePresence initial={false}>
          {state.stack.map((id, i) => (
            <ProductLayer key={`${id}-${i}`} id={id} isTop={i === state.stack.length - 1} onBack={() => dispatch({ type: "back" })} />
          ))}
        </AnimatePresence>
        {device && <div aria-hidden className="pointer-events-none absolute bottom-2 left-1/2 z-50 h-[5px] w-[134px] -translate-x-1/2 rounded-pill bg-brand-graphite" />}
      </div>
    </ToastProvider>
  );
}

/** Painel de apresentação: pular entre telas e forçar cada estado do inventário. */
function Presenter() {
  const { state, dispatch } = useCliente();
  const top = state.stack[state.stack.length - 1];
  const screen = top ? "produto" : state.tab === "home" ? "home" : state.tab === "carrinho" ? "carrinho" : "outra";
  const go = (s: "home" | "produto" | "carrinho") => {
    if (s === "home") dispatch({ type: "tab", tab: "home" });
    if (s === "carrinho") dispatch({ type: "tab", tab: "carrinho" });
    if (s === "produto") {
      dispatch({ type: "tab", tab: "home" });
      dispatch({ type: "open", id: "arroz" });
    }
  };
  const Opt = ({ on, onClick, children }: { on?: boolean; onClick: () => void; children: ReactNode }) => (
    <button type="button" onClick={onClick} aria-pressed={on} className={cn("flex min-h-11 w-full items-center rounded-sm px-3 text-left text-[15px] transition-colors", on ? "bg-brand-graphite font-bold text-white" : "text-text-primary hover:bg-surface-sunken")}>
      {children}
    </button>
  );
  const h = state.home;
  const homeState = h.committed === "kiwi" ? "sem" : h.category === "limpeza" && h.price === "acima30" ? "filtros" : h.suggesting && h.query ? "sugestoes" : "normal";
  const t = totals(state.cart, state.coupon);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-[17px] font-extrabold text-text-primary">Telas desta etapa</h2>
        <div className="mt-2 flex flex-col gap-1">
          <Opt on={screen === "home"} onClick={() => go("home")}>1. Home</Opt>
          <Opt on={screen === "produto"} onClick={() => go("produto")}>2. Detalhe do produto</Opt>
          <Opt on={screen === "carrinho"} onClick={() => go("carrinho")}>3. Carrinho</Opt>
        </div>
      </div>

      <div>
        <h2 className="text-[17px] font-extrabold text-text-primary">Estados da tela</h2>
        <div className="mt-2 flex flex-col gap-1">
          {screen === "home" && (
            <>
              <Opt on={homeState === "normal"} onClick={() => dispatch({ type: "homeReset" })}>Padrão</Opt>
              <Opt on={homeState === "sugestoes"} onClick={() => dispatch({ type: "home", patch: { query: "caf", committed: "", suggesting: true, category: "todas", price: "todos" } })}>Buscando sugestões</Opt>
              <Opt on={homeState === "sem"} onClick={() => dispatch({ type: "home", patch: { query: "kiwi", committed: "kiwi", suggesting: false, category: "todas", price: "todos" } })}>Sem resultado na busca</Opt>
              <Opt on={homeState === "filtros"} onClick={() => dispatch({ type: "home", patch: { query: "", committed: "", suggesting: false, category: "limpeza", price: "acima30" } })}>Nenhum produto com os filtros</Opt>
            </>
          )}
          {screen === "produto" && (
            <>
              <Opt on={state.productView === "normal"} onClick={() => dispatch({ type: "productView", value: "normal" })}>Padrão</Opt>
              <Opt on={state.productView === "carregando"} onClick={() => dispatch({ type: "productView", value: "carregando" })}>Carregando</Opt>
              <Opt on={state.productView === "erro"} onClick={() => dispatch({ type: "productView", value: "erro" })}>Erro ao carregar</Opt>
            </>
          )}
          {screen === "carrinho" && (
            <>
              <Opt on={!!t.count && !t.freeShipping && !state.offline} onClick={() => { dispatch({ type: "offline", value: false }); dispatch({ type: "fillCart", cart: initialCart }); }}>Com itens</Opt>
              <Opt on={!t.count} onClick={() => { dispatch({ type: "offline", value: false }); dispatch({ type: "fillCart", cart: {} }); }}>Carrinho vazio</Opt>
              <Opt on={t.freeShipping && !state.offline} onClick={() => { dispatch({ type: "offline", value: false }); dispatch({ type: "fillCart", cart: { arroz: 2, cafe: 2, patinho: 1, ovos: 1, leite: 2 } }); }}>Frete grátis atingido</Opt>
              <Opt on={state.offline} onClick={() => { if (!t.count) dispatch({ type: "fillCart", cart: initialCart }); dispatch({ type: "offline", value: !state.offline }); }}>Sem conexão (valores estimados)</Opt>
            </>
          )}
          {screen === "outra" && <p className="px-3 text-[15px] text-text-secondary">Esta aba entra na próxima etapa.</p>}
        </div>
      </div>

      <p className="text-[13px] leading-[18px] text-text-secondary">
        Dados fictícios: {products.length} produtos, preços e endereço inventados. Fotos de produto entram depois; os espaços reservados mostram o ícone da categoria.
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
          <div className="flex min-h-dvh items-center justify-center gap-16 bg-surface-sunken px-10 py-10">
            <aside className="w-[260px] shrink-0 self-start pt-10">
              <a href="/" className="text-[15px] font-bold text-text-secondary underline underline-offset-4 hover:text-text-primary">
                Todos os produtos
              </a>
              <h1 className="mt-6 font-display-italic text-[34px] font-black leading-[36px]">App do cliente</h1>
              <p className="mt-2 text-[15px] leading-[21px] text-text-secondary">iPhone 15 · 393 × 852 · primeira validação: Home, Detalhe do produto e Carrinho.</p>
              <p className="mt-6 text-[15px] leading-[21px] text-text-secondary">Toque nos produtos, mude quantidades, busque “café”, aplique o cupom VELOZ10. No detalhe, arraste da esquerda para voltar.</p>
            </aside>
            <div className="relative shrink-0 rounded-[64px] bg-brand-graphite p-[11px] shadow-[0_40px_80px_-20px_rgba(23,19,19,0.45)]">
              <div className="relative isolate h-[852px] w-[393px] overflow-hidden rounded-[53px] [clip-path:inset(0_round_53px)]">
                <App device />
                <div aria-hidden className="pointer-events-none absolute left-1/2 top-[11px] z-[60] h-[37px] w-[126px] -translate-x-1/2 rounded-pill bg-black" />
              </div>
            </div>
            <aside className="w-[260px] shrink-0 self-start pt-10">
              <Presenter />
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
