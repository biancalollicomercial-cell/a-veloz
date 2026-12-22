"use client";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Bell, ChevronRight, FlaskConical, Heart, Menu, Search, ShoppingBag, Trash2, User, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Button, FreeShippingProgress, Logo, Mascot, PresenterOption as Opt, ProductImage, QuantityStepper, SpeedStripes, ToastProvider, cn, ease, formatBRL, plural, useToast,
} from "@ds/components";
import { FREE_SHIPPING, categories, normalize, products, type Product } from "./data";
import { SiteProvider, useCart, useSite, type Demo, type Result } from "./store";

export const S = "/site";

type PageId =
  | "home" | "busca" | "produto" | "carrinho" | "checkout" | "entrar" | "conta" | "pedido" | "fidelidade" | "planos"
  | "sobre" | "contato" | "institucional" | "senha";

const pages: Array<[RegExp, PageId, string]> = [
  [/^\/site$/, "home", "Home"],
  [/^\/site\/produtos\/busca$/, "busca", "Busca de produtos"],
  [/^\/site\/produtos\/[^/]+$/, "produto", "Produto"],
  [/^\/site\/carrinho$/, "carrinho", "Carrinho"],
  [/^\/site\/checkout$/, "checkout", "Finalizar compra"],
  [/^\/site\/conta\/entrar$/, "entrar", "Entrar"],
  [/^\/site\/conta$/, "conta", "Minha conta"],
  [/^\/site\/conta\/pedidos\/[^/]+$/, "pedido", "Pedido"],
  [/^\/site\/conta\/fidelidade$/, "fidelidade", "Fidelidade"],
  [/^\/site\/conta\/planos$/, "planos", "Plano mensal"],
  [/^\/site\/sobre$/, "sobre", "Sobre"],
  [/^\/site\/contato$/, "contato", "Contato"],
  [/^\/site\/institucional$/, "institucional", "Institucional"],
  [/^\/site\/senha$/, "senha", "Em breve"],
];
function usePage() {
  const path = usePathname().replace(/\/$/, "") || S;
  const hit = pages.find(([r]) => r.test(path));
  return { id: (hit?.[1] ?? "home") as PageId, label: hit?.[2] ?? "Site", path };
}

const demos: Partial<Record<PageId, Array<[Demo, string]>>> = {
  busca: [[null, "Com resultados"], ["carregando", "Carregando"]],
  carrinho: [[null, "Com itens"], ["carregando", "Carregando"]],
  checkout: [[null, "Envio dá certo"], ["erro", "Envio dá erro"]],
  entrar: [[null, "Envio dá certo"], ["erro", "Envio dá erro"]],
  conta: [[null, "Com pedidos"], ["carregando", "Carregando"], ["semPedidos", "Sem pedidos"]],
  contato: [[null, "Envio dá certo"], ["erro", "Envio dá erro"]],
};
const results: Array<[Result, string]> = [
  ["pixPendente", "Pix esperando pagamento"],
  ["pixPago", "Pix pago"],
  ["cartao", "Cartão confirmado"],
  ["pixExpirado", "Pix expirado"],
];

/* ---------------- Busca do cabeçalho com sugestões ---------------- */
function HeaderSearch({ className }: { className?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef<HTMLDivElement>(null);
  const hits = useMemo(() => (q.trim().length < 2 ? [] : products.filter((p) => normalize(p.name).includes(normalize(q.trim()))).slice(0, 5)), [q]);
  useEffect(() => {
    const off = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", off);
    return () => document.removeEventListener("mousedown", off);
  }, []);
  const go = (term: string) => {
    setOpen(false);
    router.push(`${S}/produtos/busca?q=${encodeURIComponent(term.trim())}`);
  };
  return (
    <div ref={box} className={cn("relative", className)}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (active >= 0 && hits[active]) return router.push(`${S}/produtos/${hits[active].id}`), setOpen(false);
          go(q);
        }}
      >
        <label htmlFor="busca-site" className="sr-only">Buscar produtos</label>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-text-secondary" aria-hidden />
        <input
          id="busca-site"
          value={q}
          autoComplete="off"
          role="combobox"
          aria-expanded={open && q.trim().length >= 2}
          aria-controls="sugestoes-site"
          aria-activedescendant={active >= 0 ? `sug-${active}` : undefined}
          onChange={(e) => { setQ(e.target.value); setOpen(true); setActive(-1); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(hits.length - 1, a + 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(-1, a - 1)); }
            if (e.key === "Escape") setOpen(false);
          }}
          placeholder="Buscar arroz, café, banana..."
          className="h-12 w-full rounded-pill bg-surface-sunken pl-12 pr-4 text-[16px] outline-none ring-1 ring-inset ring-transparent placeholder:text-text-secondary focus:bg-surface-base focus:ring-2 focus:ring-brand-wine"
        />
      </form>
      <AnimatePresence>
        {open && q.trim().length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="absolute inset-x-0 top-[calc(100%+8px)] z-[60] overflow-hidden rounded-lg bg-surface-base shadow-3 ring-1 ring-border-divider"
          >
            <ul id="sugestoes-site" role="listbox" aria-label="Sugestões">
              {hits.map((p, i) => (
                <li key={p.id} id={`sug-${i}`} role="option" aria-selected={active === i}>
                  <Link href={`${S}/produtos/${p.id}`} onClick={() => setOpen(false)} className={cn("flex items-center gap-3 px-4 py-2.5", active === i ? "bg-surface-sunken" : "hover:bg-surface-sunken")}>
                    <p.icon className="size-5 text-brand-wine" aria-hidden />
                    <span className="flex-1 text-[15px] font-bold">{p.name}</span>
                    <span className="text-[15px] font-bold tabular-nums">{formatBRL(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {hits.length === 0 && <p className="px-4 py-3 text-[15px] text-text-secondary">Nada com “{q.trim()}” ainda. Tente outra palavra.</p>}
            <button type="button" onClick={() => go(q)} className="flex w-full items-center justify-between border-t border-border-divider px-4 py-3 text-[15px] font-bold hover:bg-surface-sunken">
              Ver todos os resultados para “{q.trim()}”
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Sino de notificações ---------------- */
function Notices() {
  const { state, set } = useSite();
  const [open, setOpen] = useState(false);
  const unread = state.user ? state.notices.filter((n) => !n.read).length : 0;
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={unread ? `Notificações, ${unread} novas` : "Notificações"} className="relative flex size-11 items-center justify-center rounded-pill hover:bg-surface-sunken">
        <Bell className="size-6" aria-hidden />
        {unread > 0 && <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-pill bg-brand-red text-[11px] font-black text-white">{unread}</span>}
      </button>
      <AnimatePresence>
        {open && (
          <>
            <button type="button" aria-label="Fechar notificações" className="fixed inset-0 z-[55] cursor-default" onClick={() => setOpen(false)} />
            <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }} className="absolute right-0 top-[calc(100%+8px)] z-[60] w-[min(360px,calc(100vw-24px))] overflow-hidden rounded-lg bg-surface-base shadow-3 ring-1 ring-border-divider">
              <div className="flex items-center justify-between border-b border-border-divider px-4 py-3">
                <p className="text-[16px] font-extrabold">Notificações</p>
                {unread > 0 && <button type="button" onClick={() => set({ notices: state.notices.map((n) => ({ ...n, read: true })) })} className="text-[14px] font-bold underline underline-offset-4">Marcar como lidas</button>}
              </div>
              {state.user ? (
                <ul className="max-h-[360px] divide-y divide-border-divider overflow-y-auto">
                  {state.notices.map((n) => (
                    <li key={n.id}>
                      <Link href={`${S}/conta/pedidos/${n.order}`} onClick={() => { setOpen(false); set({ notices: state.notices.map((x) => (x.id === n.id ? { ...x, read: true } : x)) }); }} className="flex gap-3 px-4 py-3 hover:bg-surface-sunken">
                        <span aria-hidden className={cn("mt-1.5 size-2.5 shrink-0 rounded-pill", n.read ? "bg-transparent" : "bg-brand-red")} />
                        <span className="min-w-0 flex-1">
                          <span className="block text-[15px] font-bold">{n.title}</span>
                          <span className="block text-[14px] text-text-secondary">{n.text}</span>
                        </span>
                        <span className="text-[13px] tabular-nums text-text-secondary">{n.at}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-5 text-center">
                  <p className="text-[15px]">Entre para receber os avisos dos seus pedidos.</p>
                  <Link href={`${S}/conta/entrar`} onClick={() => setOpen(false)} className="mt-2 inline-block text-[15px] font-bold underline underline-offset-4">Entrar</Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- 4. Carrinho lateral ---------------- */
export function CartDrawer() {
  const { state, set, qty } = useSite();
  const router = useRouter();
  const c = useCart();
  const close = () => set({ drawer: false });
  useEffect(() => {
    if (!state.drawer) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    const t = setTimeout(() => document.getElementById("gaveta-titulo")?.focus(), 80);
    return () => { window.removeEventListener("keydown", k); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.drawer]);
  return (
    <AnimatePresence>
      {state.drawer && (
        <div className="fixed inset-0 z-[80]">
          <motion.div aria-hidden className="absolute inset-0 bg-brand-graphite" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="gaveta-titulo"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease }}
            className="absolute inset-y-0 right-0 flex w-[min(440px,100vw)] flex-col bg-surface-base shadow-3"
          >
            <header className="flex items-center gap-3 border-b border-border-divider px-5 py-4">
              <h2 id="gaveta-titulo" tabIndex={-1} className="flex-1 text-[20px] font-extrabold outline-none">
                Seu carrinho {c.count > 0 && <span className="font-bold text-text-secondary">· {plural(c.count, "item", "itens")}</span>}
              </h2>
              <button type="button" onClick={close} aria-label="Fechar carrinho" className="flex size-11 items-center justify-center rounded-pill hover:bg-surface-sunken">
                <X className="size-5" aria-hidden />
              </button>
            </header>
            {c.lines.length ? (
              <>
                <div className="px-5 pt-4"><FreeShippingProgress subtotal={c.subtotal} threshold={FREE_SHIPPING} /></div>
                <ul className="flex-1 divide-y divide-border-divider overflow-y-auto px-5">
                  <AnimatePresence initial={false}>
                    {c.lines.map(({ product: p, qty: n }) => (
                      <motion.li key={p.id} layout exit={{ opacity: 0, x: 40 }} className="flex items-center gap-3 py-3">
                        <div className="w-16 shrink-0"><ProductImage icon={p.icon} name={p.name} iconSize={26} /></div>
                        <div className="min-w-0 flex-1">
                          <Link href={`${S}/produtos/${p.id}`} onClick={close} className="block truncate text-[15px] font-bold hover:underline">{p.name}</Link>
                          <p className="text-[13px] text-text-secondary">{p.unit}</p>
                          <p className="mt-0.5 text-[16px] font-extrabold tabular-nums">{formatBRL(p.price * n)}</p>
                        </div>
                        <QuantityStepper value={n} onChange={(v) => qty(p.id, v)} size="sm" itemName={p.name} />
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <footer className="border-t border-border-divider px-5 py-4">
                  <p className="flex justify-between text-[16px]"><span>Subtotal</span><strong className="tabular-nums">{formatBRL(c.subtotal)}</strong></p>
                  {c.savings > 0 && <p className="flex justify-between text-[14px] text-text-success"><span>Você economiza</span><span className="font-bold tabular-nums">{formatBRL(c.savings)}</span></p>}
                  <p className="mt-1 text-[13px] text-text-secondary">Frete e cupom no próximo passo.</p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Button variant="secondary" onClick={() => { close(); router.push(`${S}/carrinho`); }}>Ver carrinho</Button>
                    <Button onClick={() => { close(); router.push(`${S}/checkout`); }}>Finalizar</Button>
                  </div>
                </footer>
              </>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <Mascot pose="carrinho" size={150} />
                <p className="mt-3 font-display-italic text-[24px] font-black">Carrinho vazio</p>
                <p className="mt-1 text-[15px] text-text-secondary">Que tal começar pelas ofertas da semana?</p>
                <Button className="mt-5" onClick={() => { close(); router.push(`${S}#ofertas`); }}>Ver ofertas</Button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Cabeçalho ---------------- */
function Header() {
  const { state, set } = useSite();
  const c = useCart();
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  useEffect(() => setMenu(false), [path]);
  const bump = useRef(c.count);
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    if (c.count > bump.current) setPulse((p) => p + 1);
    bump.current = c.count;
  }, [c.count]);
  return (
    <header className="sticky top-0 z-50 bg-surface-base shadow-1">
      <div className="bg-brand-red text-white">
        <p className="mx-auto flex max-w-[1240px] items-center justify-center gap-2 px-4 py-1.5 text-[13px] font-bold sm:text-[14px]">
          <SpeedStripes size={16} />Entrega em até 1 hora · Frete grátis acima de R$ {FREE_SHIPPING}
        </p>
      </div>
      <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 py-3 lg:gap-6 lg:px-6">
        <button type="button" className="flex size-11 items-center justify-center rounded-pill hover:bg-surface-sunken lg:hidden" aria-label="Abrir menu" aria-expanded={menu} onClick={() => setMenu(true)}>
          <Menu className="size-6" aria-hidden />
        </button>
        <Link href={S} aria-label="A Veloz, página inicial" className="shrink-0"><Logo width={136} /></Link>
        <HeaderSearch className="hidden flex-1 md:block" />
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Notices />
          <Link href={state.user ? `${S}/conta` : `${S}/conta/entrar`} className="flex h-11 items-center gap-2 rounded-pill px-2 hover:bg-surface-sunken sm:px-3" aria-label={state.user ? `Minha conta de ${state.user.name}` : "Entrar"}>
            <User className="size-6" aria-hidden />
            <span className="hidden text-left text-[13px] leading-4 xl:block">
              {state.user ? <>Olá, {state.user.name.split(" ")[0]}<strong className="block text-[15px]">Minha conta</strong></> : <>Bem-vindo<strong className="block text-[15px]">Entrar</strong></>}
            </span>
          </Link>
          <motion.button
            key={pulse}
            type="button"
            onClick={() => set({ drawer: true })}
            animate={pulse ? { scale: [1, 1.12, 1] } : undefined}
            transition={{ duration: 0.35 }}
            aria-label={`Abrir carrinho, ${plural(c.count, "item", "itens")}`}
            className="flex h-11 items-center gap-2 rounded-pill bg-brand-red px-4 text-white hover:bg-brand-wine"
          >
            <ShoppingBag className="size-5" aria-hidden />
            <span className="text-[15px] font-extrabold tabular-nums">{c.count}</span>
            <span className="hidden text-[15px] font-bold tabular-nums sm:inline">· {formatBRL(c.subtotal)}</span>
          </motion.button>
        </div>
      </div>
      <div className="px-4 pb-3 md:hidden"><HeaderSearch /></div>
      <nav aria-label="Categorias" className="hidden border-t border-border-divider lg:block">
        <ul className="mx-auto flex max-w-[1240px] items-center gap-1 px-6">
          {categories.map((c) => (
            <li key={c.id}><Link href={`${S}/produtos/busca?cat=${c.id}`} className="block rounded-sm px-3 py-2.5 text-[15px] font-bold hover:bg-surface-sunken">{c.label}</Link></li>
          ))}
          <li className="ml-auto"><Link href={`${S}/conta/planos`} className="block px-3 py-2.5 text-[15px] font-bold text-brand-wine hover:underline">Plano mensal</Link></li>
          <li><Link href={`${S}/sobre`} className="block px-3 py-2.5 text-[15px] font-bold hover:underline">Sobre</Link></li>
        </ul>
      </nav>
      <AnimatePresence>
        {menu && (
          <div className="fixed inset-0 z-[80] lg:hidden">
            <motion.div aria-hidden className="absolute inset-0 bg-brand-graphite" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)} />
            <motion.nav aria-label="Menu" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ duration: 0.28, ease }} className="absolute inset-y-0 left-0 flex w-[min(320px,86vw)] flex-col overflow-y-auto bg-surface-base p-5">
              <div className="flex items-center justify-between">
                <Logo width={120} />
                <button type="button" onClick={() => setMenu(false)} aria-label="Fechar menu" className="flex size-11 items-center justify-center rounded-pill hover:bg-surface-sunken"><X className="size-5" aria-hidden /></button>
              </div>
              <p className="mt-6 text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Categorias</p>
              {categories.map((c) => <Link key={c.id} href={`${S}/produtos/busca?cat=${c.id}`} className="py-2.5 text-[17px] font-bold">{c.label}</Link>)}
              <p className="mt-4 text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">A Veloz</p>
              {[["Plano mensal", "/conta/planos"], ["Fidelidade", "/conta/fidelidade"], ["Sobre", "/sobre"], ["Contato", "/contato"]].map(([l, h]) => <Link key={h} href={S + h} className="py-2.5 text-[17px] font-bold">{l}</Link>)}
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- Rodapé ---------------- */
function Footer() {
  const cols: Array<[string, Array<[string, string]>]> = [
    ["Loja", [["Ofertas", "#ofertas"], ["Mercearia", "/produtos/busca?cat=mercearia"], ["Hortifrúti", "/produtos/busca?cat=hortifruti"], ["Plano mensal", "/conta/planos"]]],
    ["Minha conta", [["Entrar", "/conta/entrar"], ["Meus pedidos", "/conta"], ["Fidelidade", "/conta/fidelidade"], ["Carrinho", "/carrinho"]]],
    ["Institucional", [["Sobre", "/sobre"], ["Contato", "/contato"], ["Privacidade", "/institucional#privacidade"], ["Troca e devolução", "/institucional#troca"], ["Trabalhe conosco", "/institucional#trabalhe"]]],
  ];
  return (
    <footer className="mt-20 bg-brand-graphite text-white">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-6">
        <div>
          <Logo variant="branca" width={150} />
          <p className="mt-4 max-w-[34ch] text-[15px] text-white/80">Supermercado do bairro, com entrega rápida na sua porta. Av. dos Ipês, 850, Vila Aurora. Todos os dias, das 7h às 22h.</p>
        </div>
        {cols.map(([t, links]) => (
          <div key={t}>
            <p className="text-[14px] font-extrabold uppercase tracking-wide text-brand-yellow">{t}</p>
            <ul className="mt-3 flex flex-col gap-2">
              {links.map(([l, h]) => <li key={l}><Link href={h.startsWith("#") ? `${S}${h}` : S + h} className="text-[15px] text-white/85 hover:text-white hover:underline">{l}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1240px] px-4 py-5 text-[13px] text-white/60 lg:px-6">Protótipo com dados fictícios. Preços, pedidos e pessoas são de exemplo.</p>
      </div>
    </footer>
  );
}

/* ---------------- Painel do protótipo ---------------- */
function ProtoPanel() {
  const { state, set } = useSite();
  const page = usePage();
  const [open, setOpen] = useState(false);
  const opts = demos[page.id];
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  if (state.drawer) return null;
  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.18, ease }} className="max-h-[70vh] w-[280px] overflow-y-auto rounded-lg bg-surface-base p-4 shadow-3 ring-1 ring-border-divider">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-extrabold">Painel do protótipo</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar painel do protótipo" className="flex size-8 items-center justify-center rounded-pill hover:bg-surface-sunken"><X className="size-4" aria-hidden /></button>
            </div>
            <p className="mt-3 text-[13px] font-extrabold text-text-secondary">Conta</p>
            <div className="mt-1 flex flex-col gap-0.5">
              <Opt on={!!state.user} onClick={() => set({ user: { name: "Marina Lopes", email: "marina.lopes@exemplo.com", phone: null, cpf: null } })}>Marina conectada</Opt>
              <Opt on={!state.user} onClick={() => set({ user: null })}>Sem login</Opt>
            </div>
            <p className="mt-3 text-[13px] font-extrabold text-text-secondary">Carrinho</p>
            <div className="mt-1 flex flex-col gap-0.5">
              <Opt on={Object.keys(state.cart).length > 0} onClick={() => set({ cart: { arroz: 1, cafe: 1, banana: 2, leite: 4 } })}>Com itens</Opt>
              <Opt on={!Object.keys(state.cart).length} onClick={() => set({ cart: {}, coupon: null })}>Vazio</Opt>
            </div>
            {opts && (
              <>
                <p className="mt-3 text-[13px] font-extrabold text-text-secondary">Estados de {page.label}</p>
                <div className="mt-1 flex flex-col gap-0.5">
                  {opts.map(([d, l]) => <Opt key={l} on={state.demo === d} onClick={() => set({ demo: d })}>{l}</Opt>)}
                </div>
              </>
            )}
            {page.id === "checkout" && state.lastOrder && (
              <>
                <p className="mt-3 text-[13px] font-extrabold text-text-secondary">Resultado do pedido</p>
                <div className="mt-1 flex flex-col gap-0.5">
                  {results.map(([r, l]) => <Opt key={r} on={state.result === r} onClick={() => set({ result: r })}>{l}</Opt>)}
                </div>
              </>
            )}
            <p className="mt-3 text-[13px] font-extrabold text-text-secondary">Ir para</p>
            <div className="mt-1 flex flex-col gap-0.5">
              <Link href={`${S}/produtos/produto-que-nao-existe`} onClick={() => setOpen(false)} className="rounded-sm px-2.5 py-1.5 text-[14px] hover:bg-surface-sunken">Produto não encontrado</Link>
              <Link href={`${S}/senha`} onClick={() => setOpen(false)} className="rounded-sm px-2.5 py-1.5 text-[14px] hover:bg-surface-sunken">Em breve (com senha)</Link>
            </div>
            <p className="mt-3 text-[12px] leading-4 text-text-secondary">Dados fictícios. Código de teste: 123456. Cupom: VELOZ10.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex h-11 items-center gap-2 rounded-pill bg-brand-graphite px-4 text-[14px] font-bold text-white shadow-3 hover:bg-black">
        <FlaskConical className="size-4 text-brand-yellow" aria-hidden />Protótipo
      </button>
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const page = usePage();
  const { set } = useSite();
  useEffect(() => {
    set(page.id === "checkout" ? { demo: null } : { demo: null, lastOrder: null });
    window.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page.path]);
  if (page.id === "senha") return <>{children}<ProtoPanel /></>;
  return (
    <div className="flex min-h-dvh flex-col bg-surface-sunken">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-surface-base focus:px-4 focus:py-2 focus:font-bold">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <ProtoPanel />
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SiteProvider>
        <ToastProvider bottomOffset={80} className="left-auto right-6 w-[min(440px,calc(100vw-48px))] fixed!">
          <Frame>{children}</Frame>
        </ToastProvider>
      </SiteProvider>
    </MotionConfig>
  );
}

/* ---------------- Peças comuns das páginas ---------------- */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-4 lg:px-6", className)}>{children}</div>;
}

export function Crumbs({ items }: { items: Array<[string, string?]> }) {
  return (
    <nav aria-label="Você está em" className="pt-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-text-secondary">
        {items.map(([l, h], i) => (
          <li key={l} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
            {h ? <Link href={S + h} className="hover:underline">{l}</Link> : <span aria-current="page" className="font-bold text-text-primary">{l}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Card de produto para tela grande: abre a página do produto, adiciona sem sair. */
export function SiteProductCard({ p, onAdded }: { p: Product; onAdded?: () => void }) {
  const { state, qty, dispatch } = useSite();
  const toast = useToast();
  const n = state.cart[p.id] ?? 0;
  const fav = state.favorites.includes(p.id);
  return (
    <motion.article layout className="group relative flex flex-col rounded-lg bg-surface-base p-3 shadow-1 ring-1 ring-inset ring-border-divider transition-shadow hover:shadow-2">
      <Link href={`${S}/produtos/${p.id}`} className="block" aria-label={`Ver ${p.name}`}>
        <ProductImage icon={p.icon} name={p.name} iconSize={52} className="transition-transform duration-300 group-hover:scale-[1.02]" />
      </Link>
      {p.from && <span className="pointer-events-none absolute left-5 top-5 rounded-xs bg-brand-yellow px-2 py-0.5 text-[13px] font-black text-brand-graphite">-{Math.round((1 - p.price / p.from) * 100)}%</span>}
      <button type="button" onClick={() => dispatch({ type: "fav", id: p.id })} aria-pressed={fav} aria-label={fav ? `Tirar ${p.name} dos favoritos` : `Salvar ${p.name} nos favoritos`} className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-pill bg-surface-base/90 shadow-1">
        <Heart className={cn("size-5", fav ? "fill-brand-red text-brand-red" : "text-brand-graphite")} aria-hidden />
      </button>
      <Link href={`${S}/produtos/${p.id}`} className="mt-3 line-clamp-2 min-h-[44px] text-[15px] font-bold leading-[22px] hover:underline">{p.name}</Link>
      <p className="text-[13px] text-text-secondary">{p.unit}{p.unitPrice ? ` · ${p.unitPrice}` : ""}</p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <span>
          {p.from && <s className="block text-[13px] text-text-secondary">{formatBRL(p.from)}</s>}
          <span className="font-display-italic text-[22px] font-black leading-6">{formatBRL(p.price)}</span>
        </span>
        {n > 0 ? (
          <QuantityStepper value={n} onChange={(v) => qty(p.id, v)} size="sm" tone="brand" itemName={p.name} />
        ) : (
          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => { qty(p.id, 1); toast({ message: `${p.name} no carrinho.`, duration: 1800 }); onAdded?.(); }}
            className="flex h-10 items-center gap-1.5 rounded-pill bg-brand-red px-4 text-[14px] font-bold text-white hover:bg-brand-wine"
            aria-label={`Adicionar ${p.name} ao carrinho`}
          >
            <ShoppingBag className="size-4" aria-hidden />Adicionar
          </motion.button>
        )}
      </div>
    </motion.article>
  );
}

export { Trash2 };
