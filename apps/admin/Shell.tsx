"use client";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Bell, FlaskConical, LockKeyhole, Menu, Search, Store, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { DeskButton, Logo, Mascot, PresenterOption as Opt, ToastProvider, cn, ease, useToast } from "@ds/components";
import { productById, roleLabel, staff, type Role } from "./data";
import { extraNav, flatNav, nav, type PageId } from "./nav";
import { AdminProvider, useAdmin, type Demo } from "./store";

const demos: Partial<Record<PageId, Array<[Demo, string]>>> = {
  pedidos: [[null, "Com pedidos"], ["vazio", "Vazio"], ["carregando", "Carregando"]],
  separacao: [[null, "Fila com pedidos"], ["filaVazia", "Fila vazia"]],
  produtos: [[null, "Com produtos"], ["vazio", "Vazio"], ["carregando", "Carregando"]],
  estoque: [[null, "Saldo de todos"], ["baixo", "Estoque baixo"]],
};

function usePage() {
  const path = usePathname().replace(/\/$/, "") || "/admin";
  return flatNav.find((i) => i.href === path) ?? flatNav[0];
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { state } = useAdmin();
  const toast = useToast();
  const page = usePage();
  const role = state.role!;
  return (
    <nav aria-label="Menu do painel" className="flex h-full flex-col">
      <div className="flex items-center gap-2 px-5 pb-4 pt-5">
        <Logo width={112} />
        <span className="rounded-pill bg-brand-yellow px-2 py-0.5 text-[12px] font-extrabold text-brand-graphite">Painel</span>
      </div>
      <p className="mx-3 mb-2 flex items-center gap-2 rounded-sm bg-surface-sunken px-3 py-2 text-[13px] font-bold">
        <Store className="size-4 text-brand-wine" aria-hidden />
        Loja Vila Aurora
      </p>
      <div className="no-scrollbar flex-1 overflow-y-auto px-3 pb-4">
        {nav.map((g) => {
          const items = g.items.filter((i) => i.roles.includes(role));
          if (!items.length) return null;
          return (
            <div key={g.group} className="mt-4">
              <h2 className="px-3 text-[12px] font-extrabold uppercase tracking-wide text-text-secondary">{g.group}</h2>
              <ul className="mt-1">
                {items.map((i) => {
                  const on = i.id === page.id;
                  const Icon = i.icon;
                  return (
                    <li key={i.id}>
                      <Link
                        href={i.href}
                        onClick={onNavigate}
                        aria-current={on ? "page" : undefined}
                        className={cn("relative flex h-10 items-center gap-3 rounded-sm px-3 text-[14px] transition-colors", on ? "font-extrabold text-brand-wine" : "font-semibold text-text-primary hover:bg-surface-sunken")}
                      >
                        {on && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-sm bg-surface-brand" transition={{ type: "spring", stiffness: 500, damping: 40 }} />}
                        <Icon className="relative size-[18px] shrink-0" aria-hidden />
                        <span className="relative">{i.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
      <ul className="border-t border-border-divider px-3 py-3">
        {extraNav
          .filter((x) => x.roles.includes(role))
          .map((x) => (
            <li key={x.label}>
              <button type="button" onClick={() => toast({ message: `${x.label} está no menu, mas ainda não tem tela no sistema.`, duration: 2800 })} className="flex h-10 w-full items-center gap-3 rounded-sm px-3 text-[14px] font-semibold text-text-secondary hover:bg-surface-sunken">
                <x.icon className="size-[18px]" aria-hidden />
                {x.label}
              </button>
            </li>
          ))}
      </ul>
    </nav>
  );
}

function Alerts() {
  const { state } = useAdmin();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", off);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  const low = state.stock.filter((s) => s.active && s.qty < s.min);
  const items: Array<{ href: string; text: string }> = [
    ...state.incidents.map((i) => ({ href: "/admin/despacho", text: `Ocorrência no pedido ${i.order}: ${i.kind.toLowerCase()}` })),
    ...state.orders.filter((o) => o.lines.some((l) => l.missing) && o.status === "preparando").map((o) => ({ href: "/admin/separacao", text: `Item em falta no pedido ${o.id}` })),
    ...low.map((s) => ({ href: "/admin/estoque", text: `${productById(s.id).name}: ${s.qty} de ${s.min} no estoque` })),
  ];
  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={`Alertas, ${items.length}`} className="relative flex size-10 items-center justify-center rounded-pill hover:bg-surface-sunken">
        <Bell className="size-5" aria-hidden />
        {items.length > 0 && <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-pill bg-brand-red px-1 text-[11px] font-extrabold text-white ring-2 ring-surface-base">{items.length}</span>}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }} className="absolute right-0 top-12 z-50 w-[340px] rounded-md bg-surface-base p-2 shadow-3 ring-1 ring-border-divider">
            <p className="px-3 py-2 text-[14px] font-extrabold">Precisa de atenção</p>
            <ul>
              {items.map((i) => (
                <li key={i.text}>
                  <Link href={i.href} onClick={() => setOpen(false)} className="block rounded-sm px-3 py-2 text-[14px] hover:bg-surface-sunken">
                    {i.text}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Topbar({ onMenu }: { onMenu: () => void }) {
  const { state, set } = useAdmin();
  const router = useRouter();
  const [q, setQ] = useState("");
  const me = staff[state.role!];
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b border-border-divider bg-surface-base/95 px-4 backdrop-blur-md lg:px-8">
      <button type="button" onClick={onMenu} aria-label="Abrir menu" className="flex size-10 items-center justify-center rounded-pill hover:bg-surface-sunken lg:hidden">
        <Menu className="size-5" aria-hidden />
      </button>
      <form
        role="search"
        className="relative max-w-[420px] flex-1"
        onSubmit={(e) => {
          e.preventDefault();
          set({ search: q });
          router.push("/admin/pedidos");
        }}
      >
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar pedido, cliente ou e-mail" placeholder="Buscar pedido, cliente ou e-mail" className="h-10 w-full rounded-pill bg-surface-sunken pl-9 pr-4 text-[14px] outline-none ring-1 ring-inset ring-transparent focus:ring-2 focus:ring-brand-wine" />
      </form>
      <div className="ml-auto flex items-center gap-2">
        <Alerts />
        <span className="flex items-center gap-2.5 pl-1">
          <span aria-hidden className="flex size-9 items-center justify-center rounded-pill bg-brand-yellow text-[13px] font-black text-brand-graphite">
            {me.name.split(" ").map((p) => p[0]).join("")}
          </span>
          <span className="hidden leading-4 sm:block">
            <span className="block text-[14px] font-bold">{me.name}</span>
            <span className="block text-[12px] text-text-secondary">{roleLabel[state.role!]}</span>
          </span>
        </span>
      </div>
    </header>
  );
}

/** Painel do protótipo: troca o perfil e força os estados da página. Não existe no produto final. */
function ProtoPanel() {
  const { state, set } = useAdmin();
  const page = usePage();
  const [open, setOpen] = useState(false);
  const options = demos[page.id];
  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.18, ease }} className="w-[280px] rounded-lg bg-surface-base p-4 shadow-3 ring-1 ring-border-divider">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-extrabold">Painel do protótipo</p>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fechar painel do protótipo" className="flex size-8 items-center justify-center rounded-pill hover:bg-surface-sunken">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <p className="mt-3 text-[13px] font-extrabold text-text-secondary">Perfil</p>
            <div className="mt-1 flex flex-col gap-0.5">
              {(["equipe", "gerencia", "admin"] as Role[]).map((r) => (
                <Opt key={r} on={state.role === r} onClick={() => set({ role: r })}>{roleLabel[r]}</Opt>
              ))}
              <Opt on={!state.role} onClick={() => set({ role: null })}>Sem login</Opt>
            </div>
            {options && state.role && (
              <>
                <p className="mt-3 text-[13px] font-extrabold text-text-secondary">Estados de {page.label}</p>
                <div className="mt-1 flex flex-col gap-0.5">
                  {options.map(([d, label]) => (
                    <Opt key={label} on={state.demo === d} onClick={() => set({ demo: d })}>{label}</Opt>
                  ))}
                </div>
              </>
            )}
            <p className="mt-3 text-[12px] leading-4 text-text-secondary">Dados fictícios. Nada aqui fala com o sistema real da loja.</p>
          </motion.div>
        )}
      </AnimatePresence>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex h-11 items-center gap-2 rounded-pill bg-brand-graphite px-4 text-[14px] font-bold text-white shadow-3 hover:bg-black">
        <FlaskConical className="size-4 text-brand-yellow" aria-hidden />
        Protótipo
      </button>
    </div>
  );
}

function SignedOut() {
  const toast = useToast();
  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface-sunken p-6">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="w-full max-w-[460px] overflow-hidden rounded-lg bg-surface-base text-center shadow-2 ring-1 ring-border-divider">
        <div className="relative flex justify-center bg-brand-red pb-2 pt-6">
          <Mascot pose="pode-confiar" size={150} />
        </div>
        <div className="px-8 pb-8 pt-6">
          <Logo width={120} className="mx-auto" />
          <h1 className="mt-4 font-display-italic text-[28px] font-black leading-8">Entre para usar o painel</h1>
          <p className="mt-2 text-[15px] text-text-secondary">O painel é da equipe da loja. Entre com a sua conta para ver pedidos, separação e despacho.</p>
          <DeskButton className="mt-6 h-12 w-full text-[16px]" onClick={() => toast({ message: "O botão leva ao login do site, que entra na próxima etapa. Use o painel do protótipo para entrar.", duration: 3600 })}>
            Entrar
          </DeskButton>
        </div>
      </motion.div>
    </div>
  );
}

function NoAccess() {
  const { state } = useAdmin();
  const page = usePage();
  return (
    <div className="flex flex-col items-center py-20 text-center">
      <LockKeyhole className="size-10 text-brand-wine" aria-hidden />
      <h1 className="mt-4 text-[22px] font-extrabold">Seu perfil não abre {page.label}</h1>
      <p className="mt-1 max-w-[46ch] text-[15px] text-text-secondary">Você entrou como {roleLabel[state.role!]}. Se precisar desta página, peça acesso a quem administra o painel.</p>
      <Link href="/admin" className="mt-5 inline-flex h-10 items-center rounded-sm bg-brand-red px-4 text-[14px] font-bold text-white hover:bg-brand-wine">
        Voltar ao Dashboard
      </Link>
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  const { state, set } = useAdmin();
  const page = usePage();
  const [drawer, setDrawer] = useState(false);
  const path = usePathname();
  useEffect(() => {
    set({ demo: null });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);
  useEffect(() => {
    document.title = `${page.label} · Painel A Veloz`;
  }, [page.label]);

  if (!state.role) return <SignedOut />;
  const allowed = page.roles.includes(state.role);
  return (
    <div className="flex h-dvh bg-surface-sunken">
      <aside className="hidden w-[248px] shrink-0 border-r border-border-divider bg-surface-base lg:block">
        <Sidebar />
      </aside>
      <AnimatePresence>
        {drawer && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div aria-hidden className="absolute inset-0 bg-brand-graphite" initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <motion.aside initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }} transition={{ duration: 0.25, ease }} className="absolute inset-y-0 left-0 w-[264px] bg-surface-base shadow-3">
              <Sidebar onNavigate={() => setDrawer(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
      <div className="relative flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setDrawer(true)} />
        <main id="conteudo" className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1280px] px-4 pb-28 pt-6 lg:px-8">{allowed ? children : <NoAccess />}</div>
        </main>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AdminProvider>
        <ToastProvider bottomOffset={80} className="left-auto right-6 w-[min(440px,calc(100vw-48px))] fixed!">
          <Frame>{children}</Frame>
          <ProtoPanel />
        </ToastProvider>
      </AdminProvider>
    </MotionConfig>
  );
}
