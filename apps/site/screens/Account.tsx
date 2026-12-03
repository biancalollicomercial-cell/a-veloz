"use client";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft, Ban, CalendarClock, Check, ChevronRight, CreditCard, Gift, Heart, LogOut, MapPin, MessageCircle, Package, PauseCircle, PlayCircle, QrCode, Send, Star, Store, UserRound,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Banner, Button, Chip, CountUp, Dialog, EmptyState, Mascot, OrderSteps, OtpInput, ProductImage, RouteMap, Skeleton, SpeedStripes, StatusBadge, cn, ease, formatBRL, plural, useToast,
} from "@ds/components";
import { itemsSummary, stepIndex, stepsFor } from "@cliente/screens/OrdersScreen";
import { TEST_OTP, deliveryAddress, demoUser, loyaltyRules, maskPhone, orderTotals, plans, productById, rewards, store, type Order } from "../data";
import { Container, Crumbs, S } from "../Shell";
import { useSite } from "../store";

const field =
  "h-12 w-full rounded-sm bg-surface-base px-3 text-[16px] ring-1 ring-inset ring-border-field focus:outline-none focus:ring-2 focus:ring-brand-wine aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-status-danger";
const card = "rounded-lg bg-surface-base shadow-1 ring-1 ring-inset ring-border-divider";

/* ====================== Entrar ====================== */
export function LoginPage() {
  const { state, set } = useSite();
  const router = useRouter();
  const params = useSearchParams();
  const back = params.get("volta") === "checkout" ? `${S}/checkout` : `${S}/conta`;
  const [step, setStep] = useState<"contato" | "codigo">("contato");
  const [contact, setContact] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [code, setCode] = useState("");
  const [codeErr, setCodeErr] = useState(false);
  const [wait, setWait] = useState(0);
  const isEmail = contact.includes("@") || /[a-z]/i.test(contact);

  useEffect(() => {
    if (step === "codigo") setTimeout(() => document.querySelector<HTMLInputElement>("#otp input")?.focus(), 250);
  }, [step]);

  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  useEffect(() => {
    if (code.length < 6) return;
    if (code !== TEST_OTP) {
      setCodeErr(true);
      return;
    }
    const id = setTimeout(() => {
      set({ user: { ...demoUser, email: isEmail ? contact.trim().toLowerCase() : demoUser.email, phone: isEmail ? null : contact } });
      router.push(back);
    }, 500);
    return () => clearTimeout(id);
  }, [code, contact, isEmail, back, router, set]);

  const send = (e?: React.FormEvent) => {
    e?.preventDefault();
    const digits = contact.replace(/\D/g, "");
    if (isEmail ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim()) : digits.length !== 11) {
      setErr(isEmail ? "Confira o e-mail. Ele precisa ter @ e um domínio, como nome@email.com." : "Digite o celular com DDD, 11 números.");
      return;
    }
    setErr(null);
    setFailed(false);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      if (state.demo === "erro") return setFailed(true);
      setStep("codigo");
      setCode("");
      setCodeErr(false);
      setWait(30);
    }, 900);
  };

  if (state.user && step === "contato")
    return (
      <Container className="py-12">
        <div className={cn(card, "mx-auto max-w-[520px] py-6")}>
          <EmptyState pose="feliz-da-vida" title={`Você já entrou, ${state.user.name.split(" ")[0]}`} action={<Link href={back} className="block"><Button block>Ir para {back.endsWith("checkout") ? "Finalizar compra" : "Minha conta"}</Button></Link>}>
            Para testar a entrada do zero, escolha <strong>Sem login</strong> no painel do protótipo.
          </EmptyState>
        </div>
      </Container>
    );

  return (
    <Container className="py-10">
      <div className="mx-auto grid max-w-[980px] overflow-hidden rounded-xl bg-surface-base shadow-2 ring-1 ring-inset ring-border-divider md:grid-cols-[1fr_1.1fr]">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-brand-red p-8 text-text-on-brand md:flex">
          <div>
            <p className="font-display-italic text-[34px] font-black leading-10">Que bom ver você por aqui</p>
            <p className="mt-3 max-w-[32ch] text-[16px] text-text-on-brand/90">Entre para acompanhar pedidos, juntar pontos e repetir a compra do mês com poucos cliques.</p>
          </div>
          <Mascot pose="apresentando" size={220} />
          <SpeedStripes size={46} animate className="absolute right-6 top-6 opacity-60" />
        </div>
        <div className="p-6 md:p-10">
          <AnimatePresence mode="wait">
            {step === "contato" ? (
              <motion.form key="c" onSubmit={send} noValidate initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.22, ease }}>
                <h1 className="font-display-italic text-[30px] font-black">Entrar ou criar conta</h1>
                <p className="mt-1 text-[16px] text-text-secondary">Sem senha. A gente manda um código de 6 números.</p>
                {failed && (
                  <Banner tone="danger" title="Não conseguimos mandar o código." className="mt-5">Pode ser a conexão. Tente de novo em alguns segundos.</Banner>
                )}
                <label htmlFor="contato" className="mt-6 block text-[15px] font-bold">E-mail ou celular</label>
                <input
                  id="contato"
                  autoComplete="username"
                  value={contact}
                  onChange={(e) => { const v = e.target.value; setContact(/^[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length > 2 ? maskPhone(v) : v); setErr(null); }}
                  placeholder="nome@email.com ou (11) 90000-0000"
                  aria-invalid={!!err}
                  aria-describedby="contato-msg"
                  className={cn(field, "mt-1.5")}
                />
                <p id="contato-msg" aria-live="polite" className={cn("mt-1.5 text-[14px]", err ? "font-bold text-text-danger" : "text-text-secondary")}>{err ?? "Qualquer e-mail serve no protótipo."}</p>
                <Button type="submit" size="lg" block className="mt-6" loading={sending} loadingLabel="Mandando o código...">Receber código</Button>
                <p className="mt-6 text-[13px] text-text-secondary">Ao continuar, você concorda com os <Link href={`${S}/institucional#termos`} className="font-bold underline">Termos de uso</Link> e a <Link href={`${S}/institucional#privacidade`} className="font-bold underline">Privacidade</Link>.</p>
              </motion.form>
            ) : (
              <motion.div key="o" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.22, ease }}>
                <button type="button" onClick={() => setStep("contato")} className="inline-flex items-center gap-1 text-[15px] font-bold hover:underline"><ArrowLeft className="size-4" aria-hidden />Trocar {isEmail ? "e-mail" : "celular"}</button>
                <h1 className="mt-4 font-display-italic text-[30px] font-black">Digite o código</h1>
                <p className="mt-1 text-[16px] text-text-secondary">Mandamos para <strong className="text-text-primary">{contact}</strong>.</p>
                <div id="otp" className="mt-6 max-w-[380px]">
                  <OtpInput value={code} onChange={(v) => { setCode(v); setCodeErr(false); }} error={codeErr} />
                </div>
                <p aria-live="polite" className={cn("mt-3 text-[14px]", codeErr ? "font-bold text-text-danger" : "text-text-secondary")}>
                  {codeErr ? "Código errado. Confira os 6 números e tente de novo." : `Código de teste: ${TEST_OTP}.`}
                </p>
                <p className="mt-6 text-[15px]">
                  {wait > 0 ? (
                    <span className="text-text-secondary">Mandar de novo em <span className="tabular-nums">0:{String(wait).padStart(2, "0")}</span></span>
                  ) : (
                    <button type="button" onClick={() => send()} className="font-bold underline underline-offset-4">Mandar o código de novo</button>
                  )}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Container>
  );
}

/* ---------------- Moldura da conta (menu lateral) ---------------- */
const accountNav: Array<[string, string, typeof Package]> = [
  ["Meus pedidos", "/conta", Package],
  ["Pontos", "/conta/fidelidade", Star],
  ["Plano mensal", "/conta/planos", CalendarClock],
];

function AccountFrame({ active, title, crumbs, children }: { active: string; title: string; crumbs?: Array<[string, string?]>; children: React.ReactNode }) {
  const { state, set } = useSite();
  const router = useRouter();
  const toast = useToast();
  if (!state.user)
    return (
      <Container className="py-12">
        <div className={cn(card, "mx-auto max-w-[560px] py-6")}>
          <EmptyState pose="apresentando" title="Entre para ver sua conta" action={<Link href={`${S}/conta/entrar`} className="block"><Button block size="lg">Entrar</Button></Link>}>
            Seus pedidos, pontos e o plano mensal ficam guardados aqui.
          </EmptyState>
        </div>
      </Container>
    );
  return (
    <Container>
      <Crumbs items={crumbs ?? [["Início", ""], ["Minha conta"]]} />
      <div className="mt-4 grid grid-cols-[minmax(0,1fr)] items-start gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav aria-label="Minha conta" className={cn(card, "min-w-0 p-3 lg:sticky lg:top-44")}>
          <div className="flex items-center gap-3 px-2 py-2">
            <span aria-hidden className="flex size-11 items-center justify-center rounded-pill bg-brand-yellow font-display-italic text-[17px] font-black">{state.user.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
            <div className="min-w-0">
              <p className="truncate text-[16px] font-extrabold">{state.user.name}</p>
              <p className="truncate text-[13px] text-text-secondary">{state.user.email ?? state.user.phone}</p>
            </div>
          </div>
          <ul className="mt-2 flex gap-1 overflow-x-auto lg:flex-col">
            {accountNav.map(([l, h, Icon]) => (
              <li key={h}>
                <Link href={S + h} aria-current={active === h ? "page" : undefined} className={cn("flex items-center gap-3 whitespace-nowrap rounded-md px-3 py-2.5 text-[15px] font-bold", active === h ? "bg-surface-brand text-brand-wine" : "hover:bg-surface-sunken")}>
                  <Icon className="size-5" aria-hidden />{l}
                </Link>
              </li>
            ))}
            <li className="lg:mt-2 lg:border-t lg:border-border-divider lg:pt-2">
              <button type="button" onClick={() => { set({ user: null }); toast({ message: "Você saiu da conta. O carrinho fica guardado neste navegador.", duration: 2600 }); router.push(S); }} className="flex w-full items-center gap-3 whitespace-nowrap rounded-md px-3 py-2.5 text-[15px] font-bold text-text-danger hover:bg-surface-sunken">
                <LogOut className="size-5" aria-hidden />Sair
              </button>
            </li>
          </ul>
        </nav>
        <div className="min-w-0">
          <h1 className="font-display-italic text-[34px] font-black leading-10">{title}</h1>
          {children}
        </div>
      </div>
    </Container>
  );
}

/* ====================== Minha conta ====================== */
type Filter = "todos" | "andamento" | "entregues" | "cancelados";
const filters: Array<[Filter, string, (o: Order) => boolean]> = [
  ["todos", "Todos", () => true],
  ["andamento", "Em andamento", (o) => !["entregue", "cancelado"].includes(o.status)],
  ["entregues", "Entregues", (o) => o.status === "entregue"],
  ["cancelados", "Cancelados", (o) => o.status === "cancelado"],
];

export function AccountPage() {
  const { state, set } = useSite();
  const toast = useToast();
  const [filter, setFilter] = useState<Filter>("todos");
  const [editing, setEditing] = useState(false);
  const [phone, setPhone] = useState(state.user?.phone ?? "");
  const orders = state.demo === "semPedidos" ? [] : state.orders;
  const list = orders.filter(filters.find((f) => f[0] === filter)![2]);
  const plan = state.subscription && plans.find((p) => p.id === state.subscription!.plan);
  const first = state.user?.name.split(" ")[0];

  return (
    <AccountFrame active="/conta" title={`Olá, ${first ?? ""}`}>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <Link href={`${S}/conta/fidelidade`} className={cn(card, "group p-5 hover:ring-brand-wine")}>
          <p className="flex items-center gap-2 text-[15px] font-bold text-text-secondary"><Star className="size-4 text-brand-wine" aria-hidden />Seus pontos</p>
          <p className="mt-1 font-display-italic text-[32px] font-black tabular-nums">{state.points.toLocaleString("pt-BR")}</p>
          <p className="flex items-center gap-1 text-[14px] font-bold text-brand-wine">Ver recompensas<ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></p>
        </Link>
        <Link href={`${S}/conta/planos`} className={cn(card, "group p-5 hover:ring-brand-wine")}>
          <p className="flex items-center gap-2 text-[15px] font-bold text-text-secondary"><CalendarClock className="size-4 text-brand-wine" aria-hidden />Plano mensal</p>
          <p className="mt-1 text-[22px] font-extrabold leading-9">{plan ? plan.name : "Nenhum ainda"}</p>
          <p className="flex items-center gap-1 text-[14px] font-bold text-brand-wine">{plan ? (state.subscription!.paused ? "Pausado · retomar" : `Próxima entrega ${state.subscription!.next}`) : "Conhecer os planos"}<ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></p>
        </Link>
        <div className={cn(card, "p-5")}>
          <p className="flex items-center gap-2 text-[15px] font-bold text-text-secondary"><Heart className="size-4 text-brand-wine" aria-hidden />Favoritos</p>
          <p className="mt-1 font-display-italic text-[32px] font-black tabular-nums">{state.favorites.length}</p>
          <p className="truncate text-[14px] text-text-secondary">{state.favorites.map((f) => productById(f).name.split(" ")[0]).join(", ") || "Toque no coração dos produtos"}</p>
        </div>
      </div>

      <section aria-labelledby="pedidos" className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="pedidos" className="text-[22px] font-extrabold">Meus pedidos</h2>
          {orders.length > 0 && <div className="flex flex-wrap gap-2">{filters.map(([id, l, t]) => <Chip key={id} label={l} count={orders.filter(t).length} selected={filter === id} onClick={() => setFilter(id)} />)}</div>}
        </div>
        {state.demo === "carregando" ? (
          <div className="mt-4 flex flex-col gap-3" aria-hidden>{[0, 1, 2].map((i) => <div key={i} className={cn(card, "p-5")}><Skeleton className="h-5 w-40" /><Skeleton className="mt-3 h-3 w-2/3" /><Skeleton className="mt-5 h-2 w-full" /></div>)}<p className="sr-only" role="status">Carregando pedidos</p></div>
        ) : !orders.length ? (
          <div className={cn(card, "mt-4 py-6")}>
            <EmptyState pose="cesta-cheia" title="Nenhum pedido por enquanto" action={<Link href={`${S}/#ofertas`}><Button>Ver ofertas da semana</Button></Link>}>Quando você comprar, cada pedido aparece aqui com o caminho até a sua porta.</EmptyState>
          </div>
        ) : !list.length ? (
          <p className={cn(card, "mt-4 p-6 text-center text-[16px] text-text-secondary")}>Nenhum pedido neste filtro.</p>
        ) : (
          <ul className="mt-4 flex flex-col gap-3">
            {list.map((o) => {
              const idx = stepIndex(o);
              return (
                <li key={o.id}>
                  <Link href={`${S}/conta/pedidos/${o.id}`} className={cn(card, "group block p-5 transition-shadow hover:ring-2 hover:ring-brand-wine")}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[17px] font-extrabold">Pedido nº {o.id} <span className="font-normal text-text-secondary">· {o.date}</span></p>
                        <p className="mt-0.5 text-[15px] text-text-secondary">{itemsSummary(o)}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <StatusBadge status={o.status} />
                        <span className="text-[17px] font-extrabold tabular-nums">{formatBRL(orderTotals(o).total)}</span>
                        <ChevronRight className="size-5 text-text-secondary transition-transform group-hover:translate-x-0.5" aria-hidden />
                      </div>
                    </div>
                    {o.pending && <p className="mt-3 rounded-sm bg-status-warning-tint px-3 py-2 text-[14px] font-bold">Faltou um item. Responda a troca sugerida.</p>}
                    {idx >= 0 && idx < 4 && <div className="mt-4"><OrderSteps steps={stepsFor(o)} current={idx} /></div>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="dados" className={cn(card, "mt-8 p-5")}>
        <div className="flex items-center justify-between">
          <h2 id="dados" className="text-[20px] font-extrabold">Seus dados</h2>
          {!editing && <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>Editar</Button>}
        </div>
        {editing ? (
          <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={(e) => { e.preventDefault(); set({ user: { ...state.user!, phone: phone || null } }); setEditing(false); toast({ message: "Dados salvos.", duration: 1800 }); }}>
            <div><label htmlFor="nome" className="text-[15px] font-bold">Nome</label><input id="nome" defaultValue={state.user?.name} className={cn(field, "mt-1.5")} readOnly aria-describedby="nome-msg" /><p id="nome-msg" className="mt-1 text-[13px] text-text-secondary">Para mudar o nome, fale com a loja.</p></div>
            <div><label htmlFor="tel" className="text-[15px] font-bold">Celular</label><input id="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} placeholder="(11) 90000-0000" className={cn(field, "mt-1.5")} /></div>
            <div className="flex gap-2 md:col-span-2"><Button type="submit">Salvar</Button><Button type="button" variant="ghost" onClick={() => setEditing(false)}>Cancelar</Button></div>
          </form>
        ) : (
          <dl className="mt-3 grid gap-3 text-[15px] md:grid-cols-2">
            <div className="flex items-start gap-2"><UserRound className="mt-0.5 size-4 text-text-secondary" aria-hidden /><div><dt className="sr-only">Nome</dt><dd>{state.user?.name}</dd><dd className="text-text-secondary">{state.user?.email ?? "Sem e-mail"} · {state.user?.phone ?? "Sem celular"}</dd></div></div>
            <div className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 text-text-secondary" aria-hidden /><div><dt className="sr-only">Endereço</dt><dd>{deliveryAddress.street}</dd><dd className="text-text-secondary">{deliveryAddress.district} · CEP {deliveryAddress.cep}</dd></div></div>
          </dl>
        )}
      </section>
    </AccountFrame>
  );
}

/* ====================== Pedido ====================== */
type Msg = { from: "eu" | "loja"; text: string; time: string };

function useSeconds(start?: number) {
  const [s, setS] = useState(start ?? 0);
  useEffect(() => {
    if (!start) return;
    setS(start);
    const id = setInterval(() => setS((v) => Math.max(0, v - 1)), 1000);
    return () => clearInterval(id);
  }, [start]);
  return s;
}

export function OrderPage({ id }: { id: string }) {
  const { state } = useSite();
  const order = state.orders.find((o) => o.id === id);
  if (!state.user) return <AccountFrame active="" title="">{null}</AccountFrame>;
  if (!order)
    return (
      <Container className="py-12">
        <div className={cn(card, "mx-auto max-w-[560px] py-6")}>
          <EmptyState pose="pensativo" title="Não achamos esse pedido" action={<Link href={`${S}/conta`} className="block"><Button block>Ver meus pedidos</Button></Link>}>
            Ele pode ser de outra conta, ou o número está diferente.
          </EmptyState>
        </div>
      </Container>
    );
  return <OrderView order={order} />;
}

function OrderView({ order }: { order: Order }) {
  const { state, set, dispatch } = useSite();
  const toast = useToast();
  const router = useRouter();
  const left = useSeconds(order.pending?.seconds);
  const [msgs, setMsgs] = useState<Msg[]>(
    order.id === "4827"
      ? [
          { from: "loja", text: "Oi! Aqui é o Marcos, estou separando o seu pedido.", time: "10:51" },
          { from: "loja", text: "O café da marca que você escolheu acabou. Mandei uma sugestão de troca aí no pedido.", time: "10:55" },
        ]
      : [{ from: "loja", text: "Oi! Pedido recebido. Qualquer dúvida sobre os itens, é só chamar.", time: order.times[0] ?? "agora" }],
  );
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    end.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [msgs]);

  const { subtotal, total } = orderTotals(order);
  const idx = stepIndex(order);
  const steps = stepsFor(order).map((s, i) => ({ ...s, time: order.times[i] }));
  const pending = order.pending;
  const pendingProduct = pending && productById(pending.itemId);
  const pendingItem = pending && order.items.find((i) => i.id === pending.itemId);
  const closed = order.chat === "encerrado";
  const onSite = state.cardOnSite.includes(order.id);
  const payLabel = order.payment === "pix" ? "Pix" : order.payment === "dinheiro" ? `Dinheiro ${order.mode === "retirada" ? "no balcão" : "na entrega"}` : onSite ? "Cartão de crédito pelo site" : `Cartão ${order.mode === "retirada" ? "no balcão" : "na entrega"}`;

  const accept = () => {
    if (!pending) return;
    dispatch({ type: "order", id: order.id, patch: { pending: undefined, items: order.items.map((i) => (i.id === pending.itemId ? { ...i, status: "trocado", substitute: pending.suggestion } : i)) } });
    toast({ message: `Troca aceita: ${pending.suggestion.name}.`, duration: 2400 });
  };
  const remove = () => {
    if (!pending || !pendingProduct || !pendingItem) return;
    const back = pendingProduct.price * pendingItem.qty;
    dispatch({ type: "order", id: order.id, patch: { pending: undefined, refund: (order.refund ?? 0) + back, items: order.items.map((i) => (i.id === pending.itemId ? { ...i, status: "removido" } : i)) } });
    toast({ message: `${pendingProduct.name} removido. ${formatBRL(back)} voltam pelo Pix.`, duration: 3200 });
  };
  const sendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "eu", text: text.trim(), time: "agora" }]);
    setText("");
    setTimeout(() => setMsgs((m) => [...m, { from: "loja", text: "Combinado! Já anotei aqui.", time: "agora" }]), 1400);
  };

  return (
    <AccountFrame active="/conta" title={`Pedido nº ${order.id}`} crumbs={[["Início", ""], ["Minha conta", "/conta"], [`Pedido ${order.id}`]]}>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <StatusBadge status={order.status} />
        <span className="text-[15px] text-text-secondary">{order.date} · {order.when}</span>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1fr)] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-5">
          {idx >= 0 && (
            <section aria-label="Etapas" className={cn(card, "p-5")}>
              <OrderSteps steps={steps} current={idx} />
            </section>
          )}
          {order.status === "cancelado" && <Banner tone="danger" title="Pedido cancelado.">{order.canceledNote}</Banner>}
          {order.status === "aguardando" && (
            <Banner tone="warning" title="Falta pagar o Pix." action={<Button size="sm" icon={<QrCode className="size-4" aria-hidden />} onClick={() => { set({ lastOrder: order.id, result: "pixPendente" }); router.push(`${S}/checkout`); }}>Pagar com Pix</Button>}>
              A separação começa assim que o banco confirmar.
            </Banner>
          )}
          {order.status === "pronto" && (
            <Banner tone="success" title="Pode vir buscar.">
              Seu pedido está no balcão da {store.street}. Diga o número {order.id} no caixa.
            </Banner>
          )}

          <AnimatePresence>
            {pending && pendingProduct && (
              <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25, ease }} aria-labelledby="falta" className="overflow-hidden rounded-lg bg-status-warning-tint p-5 ring-2 ring-inset ring-brand-yellow">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 id="falta" className="text-[19px] font-extrabold">Faltou um item</h2>
                  <span className="rounded-pill bg-surface-base px-3 py-1 text-[14px] font-bold tabular-nums" role="timer">Responda em {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</span>
                </div>
                <p className="mt-1 text-[15px]">O <strong>{pendingProduct.name.toLowerCase()}</strong> acabou na loja. Sem resposta, a troca sugerida segue no pedido.</p>
                <div className="mt-4 flex items-center gap-4 rounded-md bg-surface-base p-3">
                  <div className="w-16 shrink-0"><ProductImage icon={pendingProduct.icon} name={pending.suggestion.name} iconSize={24} /></div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] font-bold">{pending.suggestion.name}</p>
                    <p className="text-[14px] text-text-secondary">
                      {pending.suggestion.unit} · {formatBRL(pending.suggestion.price)} ({pending.suggestion.price > pendingProduct.price ? "+" : "−"}{formatBRL(Math.abs(pending.suggestion.price - pendingProduct.price))})
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button onClick={accept} icon={<Check className="size-4" aria-hidden />}>Aceitar a troca</Button>
                  <Button variant="secondary" onClick={remove}>Tirar do pedido</Button>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {order.mode === "entrega" && !["cancelado", "aguardando"].includes(order.status) && (
            <section aria-label="Rota da entrega" className={cn(card, "overflow-hidden p-3")}>
              <RouteMap
                progress={{ pago: 0, preparando: 0, saiu: 0.38, entregue: 1, pronto: 1, aguardando: 0, cancelado: 0 }[order.status]}
                live={order.status === "saiu"}
                eta={order.status === "saiu" ? "Chega em 8 min" : order.status === "entregue" ? "Entregue" : "Separando na loja"}
                label={order.status === "entregue" ? "Mapa: pedido entregue em casa" : order.status === "saiu" ? "Mapa: entregador a caminho da sua casa, cerca de 8 minutos" : "Mapa: pedido sendo separado na loja"}
                className="max-h-[360px]"
              />
              {order.status === "saiu" && (
                <div className="mt-3 flex items-center gap-3 rounded-md p-3 ring-1 ring-inset ring-border-divider">
                  <span aria-hidden className="flex size-11 items-center justify-center rounded-pill bg-brand-yellow font-display-italic text-[17px] font-black">RS</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[16px] font-extrabold">Rafael está a caminho</p>
                    <p className="text-[14px] text-text-secondary">Moto vermelha · placa ABC1D23</p>
                  </div>
                </div>
              )}
            </section>
          )}

          <section aria-labelledby="itens" className={cn(card, "p-5")}>
            <h2 id="itens" className="text-[19px] font-extrabold">Itens · {plural(order.items.reduce((a, i) => a + i.qty, 0), "item", "itens")}</h2>
            <ul className="mt-3 divide-y divide-border-divider">
              {order.items.map((it) => {
                const p = productById(it.id);
                const name = it.substitute?.name ?? p.name;
                const price = (it.substitute?.price ?? p.price) * it.qty;
                return (
                  <li key={it.id} className={cn("flex items-center gap-4 py-3", it.status === "removido" && "opacity-60")}>
                    <div className="w-12 shrink-0"><ProductImage icon={p.icon} name={name} iconSize={20} /></div>
                    <div className="min-w-0 flex-1">
                      <p className={cn("text-[15px] font-bold", it.status === "removido" && "line-through")}>{it.qty}× {name}</p>
                      {it.status === "trocado" && <p className="text-[13px] font-bold text-brand-wine">Trocado no lugar de {p.name.toLowerCase()}</p>}
                      {it.status === "removido" && <p className="text-[13px] font-bold text-text-danger">Tirado do pedido</p>}
                    </div>
                    <span className={cn("text-[15px] font-bold tabular-nums", it.status === "removido" && "line-through")}>{formatBRL(price)}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <div className="flex flex-col gap-5 xl:sticky xl:top-44">
          <section aria-labelledby="resumo" className={cn(card, "p-5")}>
            <h2 id="resumo" className="text-[19px] font-extrabold">Resumo</h2>
            <dl className="mt-3 flex flex-col gap-2 text-[15px]">
              <div className="flex justify-between"><dt>Produtos</dt><dd className="tabular-nums">{formatBRL(subtotal)}</dd></div>
              <div className="flex justify-between"><dt>{order.mode === "retirada" ? "Retirada" : "Entrega"}</dt><dd className="tabular-nums">{order.fee === 0 ? <strong className="text-text-success">Grátis</strong> : formatBRL(order.fee)}</dd></div>
              <div className="flex justify-between border-t border-border-divider pt-2 text-[17px] font-extrabold"><dt>Total</dt><dd className="tabular-nums">{formatBRL(total)}</dd></div>
              {order.refund ? <div className="flex justify-between font-bold text-text-success"><dt>Valor devolvido</dt><dd className="tabular-nums">{formatBRL(order.refund)}</dd></div> : null}
            </dl>
            <div className="mt-4 flex flex-col gap-2 border-t border-border-divider pt-3 text-[14px]">
              <p className="flex items-center gap-2"><CreditCard className="size-4 text-text-secondary" aria-hidden />{payLabel}</p>
              <p className="flex items-start gap-2">{order.mode === "retirada" ? <Store className="mt-0.5 size-4 text-text-secondary" aria-hidden /> : <MapPin className="mt-0.5 size-4 text-text-secondary" aria-hidden />}{order.mode === "retirada" ? `${store.name}, ${store.street}` : `${deliveryAddress.street}, ${deliveryAddress.district}`}</p>
            </div>
          </section>

          {order.status !== "cancelado" && (
            <section aria-labelledby="chat" className={cn(card, "flex flex-col p-5")}>
              <h2 id="chat" className="flex items-center gap-2 text-[19px] font-extrabold"><MessageCircle className="size-5 text-brand-wine" aria-hidden />Fale com o separador</h2>
              <p className="text-[13px] text-text-secondary">Marcos · {closed ? "chat encerrado" : "online agora"}</p>
              <ul className="mt-3 flex max-h-[280px] flex-col gap-2 overflow-y-auto" aria-live="polite">
                {msgs.map((m, i) => (
                  <motion.li key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease }} className={cn("flex", m.from === "eu" ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[85%] rounded-lg px-3 py-2 text-[14px] leading-5", m.from === "eu" ? "rounded-br-sm bg-brand-wine text-text-on-brand" : "rounded-bl-sm bg-surface-sunken")}>
                      <span className="sr-only">{m.from === "eu" ? "Você" : "Separador"}: </span>{m.text}
                      <span className={cn("ml-2 text-[11px]", m.from === "eu" ? "text-text-on-brand/80" : "text-text-secondary")}>{m.time}</span>
                    </div>
                  </motion.li>
                ))}
                <div ref={end} />
              </ul>
              {closed ? (
                <p className="mt-3 text-[14px] text-text-secondary">O chat fecha quando o pedido sai da loja.</p>
              ) : (
                <form onSubmit={sendMsg} className="mt-3 flex gap-2">
                  <input aria-label="Mensagem para o separador" value={text} onChange={(e) => setText(e.target.value)} placeholder="Escreva sua mensagem" className={cn(field, "h-11 rounded-pill px-4")} />
                  <button type="submit" aria-label="Enviar" disabled={!text.trim()} className="flex size-11 shrink-0 items-center justify-center rounded-pill bg-brand-red text-text-on-brand disabled:opacity-40"><Send className="size-4" aria-hidden /></button>
                </form>
              )}
            </section>
          )}
        </div>
      </div>
    </AccountFrame>
  );
}

/* ====================== Fidelidade ====================== */
export function LoyaltyPage() {
  const { state, set } = useSite();
  const toast = useToast();
  const [ask, setAsk] = useState<(typeof rewards)[number] | null>(null);
  const active = rewards.filter((r) => r.active);
  const redeem = () => {
    if (!ask) return;
    set({ points: state.points - ask.cost, pointsLog: [["Agora", `Troca: ${ask.name}`, -ask.cost], ...state.pointsLog], redeemed: [...state.redeemed, ask.id] });
    toast({ message: `Troca feita: ${ask.name}. Ela entra no seu próximo pedido.`, duration: 3000 });
    setAsk(null);
  };
  return (
    <AccountFrame active="/conta/fidelidade" title="Seus pontos" crumbs={[["Início", ""], ["Minha conta", "/conta"], ["Pontos"]]}>
      <div className="mt-5 grid gap-4 md:grid-cols-[1.2fr_1fr]">
        <div className="relative overflow-hidden rounded-lg bg-brand-wine p-6 text-text-on-brand shadow-2">
          <p className="text-[15px] font-bold text-text-on-brand/85">Saldo disponível</p>
          <p className="mt-1 font-display-italic text-[52px] font-black leading-[56px] tabular-nums"><CountUp value={state.points} format={(n) => Math.round(n).toLocaleString("pt-BR")} /> <span className="text-[22px]">pontos</span></p>
          <p className="mt-2 text-[15px] text-text-on-brand/85">Os pontos de cada compra valem por {loyaltyRules.expiryMonths} meses.</p>
          <div className="absolute -bottom-4 right-2"><Mascot pose="orgulhoso" size={130} /></div>
        </div>
        <div className={cn(card, "p-5")}>
          <h2 className="text-[18px] font-extrabold">Como funciona</h2>
          <ul className="mt-3 flex flex-col gap-2.5 text-[15px]">
            <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-text-success" aria-hidden />Cada R$ {loyaltyRules.perReal} em compras vira 1 ponto.</li>
            <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-text-success" aria-hidden />Conta para pedidos a partir de {formatBRL(loyaltyRules.minOrder)}.</li>
            <li className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-text-success" aria-hidden />Pedido cancelado tira os pontos que ele deu.</li>
          </ul>
        </div>
      </div>

      <section aria-labelledby="trocar" className="mt-8">
        <h2 id="trocar" className="text-[22px] font-extrabold">Trocar pontos</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {active.map((r) => {
            const can = state.points >= r.cost;
            const pct = Math.min(1, state.points / r.cost);
            const done = state.redeemed.filter((x) => x === r.id).length;
            return (
              <li key={r.id} className={cn(card, "flex flex-col p-5")}>
                <Gift className="size-7 text-brand-red" aria-hidden />
                <p className="mt-3 text-[18px] font-extrabold">{r.name}</p>
                <p className="text-[15px] font-bold text-brand-wine tabular-nums">{r.cost.toLocaleString("pt-BR")} pontos</p>
                <div className="mt-3 h-2 overflow-hidden rounded-pill bg-surface-sunken" role="img" aria-label={can ? "Pontos suficientes" : `Faltam ${r.cost - state.points} pontos`}>
                  <motion.div className={cn("h-full rounded-pill", can ? "bg-status-success" : "bg-brand-yellow")} initial={{ width: 0 }} animate={{ width: `${pct * 100}%` }} transition={{ duration: 0.6, ease }} />
                </div>
                <p className="mt-1.5 text-[13px] text-text-secondary">{can ? "Dá para trocar agora." : `Faltam ${(r.cost - state.points).toLocaleString("pt-BR")} pontos.`}{done ? ` Você já trocou ${done}×.` : ""}</p>
                <Button className="mt-4" variant={can ? "primary" : "secondary"} disabled={!can} onClick={() => setAsk(r)}>Trocar</Button>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="extrato" className={cn(card, "mt-8 p-5")}>
        <h2 id="extrato" className="text-[20px] font-extrabold">Extrato</h2>
        <ul className="mt-3 divide-y divide-border-divider">
          {state.pointsLog.map(([when, what, n], i) => (
            <li key={i} className="flex items-center justify-between gap-3 py-3 text-[15px]">
              <div><p className="font-bold">{what}</p><p className="text-[13px] text-text-secondary">{when}</p></div>
              <span className={cn("font-extrabold tabular-nums", n > 0 ? "text-text-success" : "text-text-danger")}>{n > 0 ? "+" : "−"}{Math.abs(n)}</span>
            </li>
          ))}
        </ul>
      </section>

      <Dialog open={!!ask} onClose={() => setAsk(null)} title={`Trocar por ${ask?.name.toLowerCase()}?`} confirmLabel={`Trocar ${ask?.cost ?? ""} pontos`} onConfirm={redeem}>
        Sobram {ask ? (state.points - ask.cost).toLocaleString("pt-BR") : 0} pontos. A recompensa entra sozinha no seu próximo pedido.
      </Dialog>
    </AccountFrame>
  );
}

/* ====================== Plano mensal ====================== */
const weekDays = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

export function PlansPage() {
  const { state, set } = useSite();
  const toast = useToast();
  const [choosing, setChoosing] = useState<string | null>(null);
  const [day, setDay] = useState("Terça");
  const [pay, setPay] = useState<"pix" | "cartao">("pix");
  const [paying, setPaying] = useState(false);
  const [confirm, setConfirm] = useState<"pausar" | "cancelar" | null>(null);
  const sub = state.subscription;
  const plan = sub && plans.find((p) => p.id === sub.plan);
  const chosen = choosing && plans.find((p) => p.id === choosing);

  const subscribe = () => {
    if (!chosen) return;
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      set({ subscription: { plan: chosen.id, since: "dez. 2026", next: `${day.toLowerCase()}, 8 dez.`, paid: chosen.price, day, pay } });
      setChoosing(null);
      toast({ message: `Pronto! Plano ${chosen.name} assinado. Primeira entrega ${day.toLowerCase()}.`, duration: 3000 });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1000);
  };

  if (!state.user)
    return <AccountFrame active="/conta/planos" title="">{null}</AccountFrame>;

  return (
    <AccountFrame active="/conta/planos" title="Plano mensal" crumbs={[["Início", ""], ["Minha conta", "/conta"], ["Plano mensal"]]}>
      {sub && plan ? (
        <>
          <div className="mt-5 grid gap-4 md:grid-cols-[1.3fr_1fr]">
            <div className={cn("relative overflow-hidden rounded-lg p-6 shadow-2", sub.paused ? "bg-surface-base ring-1 ring-inset ring-border-divider" : "bg-brand-red text-text-on-brand")}>
              <p className={cn("text-[14px] font-bold", sub.paused ? "text-text-secondary" : "text-text-on-brand/85")}>{sub.paused ? "Pausado" : "Ativo"} desde {sub.since}</p>
              <p className="mt-1 font-display-italic text-[38px] font-black leading-[44px]">{plan.name}</p>
              <p className="mt-1 text-[17px] font-bold">{formatBRL(plan.price)} por mês</p>
              <p className="mt-4 text-[15px]">{sub.paused ? "Nenhuma entrega nem cobrança enquanto estiver pausado." : `Próxima entrega: ${sub.next}.`}</p>
              {!sub.paused && <div className="absolute -bottom-3 right-3"><Mascot pose="com-a-caixa" size={130} /></div>}
            </div>
            <div className={cn(card, "p-5")}>
              <h2 className="text-[18px] font-extrabold">Vem na cesta</h2>
              <ul className="mt-2 flex flex-col gap-1.5 text-[15px]">{plan.basket.map((b) => <li key={b} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-text-success" aria-hidden />{b}</li>)}</ul>
              <h3 className="mt-4 text-[15px] font-extrabold">Benefícios</h3>
              <ul className="mt-1 flex flex-col gap-1 text-[14px] text-text-secondary">{plan.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
          </div>
          <section aria-labelledby="parcelas" className={cn(card, "mt-6 p-5")}>
            <h2 id="parcelas" className="text-[20px] font-extrabold">Pagamentos</h2>
            <ul className="mt-3 divide-y divide-border-divider text-[15px]">
              <li className="flex items-center justify-between py-3"><span>Dezembro · {sub.pay === "cartao" ? "Cartão pelo site" : "Pix"}</span><span className="flex items-center gap-2 font-bold text-text-success"><Check className="size-4" aria-hidden />Pago {formatBRL(sub.paid)}</span></li>
              <li className="flex items-center justify-between py-3 text-text-secondary"><span>Janeiro</span><span>{sub.paused ? "Pausado" : `Vence em 8 jan. · ${formatBRL(plan.price)}`}</span></li>
            </ul>
          </section>
          <div className="mt-6 flex flex-wrap gap-3">
            {sub.paused ? (
              <Button icon={<PlayCircle className="size-5" aria-hidden />} onClick={() => { set({ subscription: { ...sub, paused: false } }); toast({ message: "Plano retomado. A próxima cesta sai no dia combinado.", duration: 2600 }); }}>Retomar plano</Button>
            ) : (
              <Button variant="secondary" icon={<PauseCircle className="size-5" aria-hidden />} onClick={() => setConfirm("pausar")}>Pausar por um mês</Button>
            )}
            <Button variant="ghost" icon={<Ban className="size-5" aria-hidden />} onClick={() => setConfirm("cancelar")}>Cancelar plano</Button>
          </div>
          <Dialog
            open={confirm === "pausar"}
            onClose={() => setConfirm(null)}
            title="Pausar o plano por um mês?"
            confirmLabel="Pausar"
            onConfirm={() => { set({ subscription: { ...sub, paused: true } }); setConfirm(null); toast({ message: "Plano pausado. Nada é cobrado em janeiro.", duration: 2600 }); }}
          >
            A cesta de janeiro não sai e nada é cobrado. Você retoma quando quiser.
          </Dialog>
          <Dialog
            open={confirm === "cancelar"}
            onClose={() => setConfirm(null)}
            title="Cancelar o plano mensal?"
            confirmLabel="Cancelar plano"
            cancelLabel="Manter plano"
            destructive
            onConfirm={() => { set({ subscription: null }); setConfirm(null); toast({ message: "Plano cancelado. A cesta de dezembro, já paga, continua de pé.", duration: 3000 }); }}
          >
            A cesta deste mês, que já foi paga, continua de pé. Depois dela, nenhuma cobrança nova.
          </Dialog>
        </>
      ) : chosen ? (
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1fr_320px]">
          <div className={cn(card, "p-6")}>
            <button type="button" onClick={() => setChoosing(null)} className="inline-flex items-center gap-1 text-[15px] font-bold hover:underline"><ArrowLeft className="size-4" aria-hidden />Ver os dois planos</button>
            <h2 className="mt-3 text-[22px] font-extrabold">Assinar {chosen.name}</h2>
            <fieldset className="mt-5">
              <legend className="text-[16px] font-bold">Em que dia a cesta chega?</legend>
              <div className="mt-2 flex flex-wrap gap-2">{weekDays.map((d) => <Chip key={d} label={d} selected={day === d} onClick={() => setDay(d)} />)}</div>
              <p className="mt-2 text-[14px] text-text-secondary">Sempre no mesmo dia da semana, a cada 4 semanas.</p>
            </fieldset>
            <fieldset className="mt-6">
              <legend className="text-[16px] font-bold">Como pagar a mensalidade</legend>
              <div className="mt-2 grid gap-3 md:grid-cols-2">
                {([["pix", "Pix todo mês", "Mandamos o código 2 dias antes."], ["cartao", "Cartão de crédito", "Cobrança automática todo mês."]] as const).map(([v, t, d]) => (
                  <label key={v} className={cn("flex cursor-pointer items-start gap-3 rounded-md p-4 ring-inset", pay === v ? "ring-2 ring-brand-wine" : "ring-[1.5px] ring-border-field")}>
                    <input type="radio" name="pagplano" value={v} checked={pay === v} onChange={() => setPay(v)} className="mt-1 accent-[var(--color-brand-wine)]" />
                    <span><span className="block text-[16px] font-bold">{t}</span><span className="text-[14px] text-text-secondary">{d}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <aside className={cn(card, "p-5 lg:sticky lg:top-44")}>
            <p className="text-[15px] text-text-secondary">Primeira mensalidade</p>
            <p className="font-display-italic text-[34px] font-black tabular-nums">{formatBRL(chosen.price)}</p>
            <p className="text-[14px] text-text-secondary">Primeira entrega: {day.toLowerCase()}, 8 dez.</p>
            <Button size="lg" block className="mt-5" loading={paying} loadingLabel="Confirmando..." onClick={subscribe}>Assinar e pagar</Button>
            <p className="mt-3 text-[13px] text-text-secondary">Pausa ou cancela quando quiser, aqui em Minha conta.</p>
          </aside>
        </div>
      ) : (
        <>
          <p className="mt-2 max-w-[60ch] text-[17px] text-text-secondary">A compra do mês chega sozinha, sempre no mesmo dia. Você escolhe a cesta e a gente lembra por você.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {plans.filter((p) => p.active).map((p, i) => (
              <motion.article key={p.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease, delay: i * 0.08 }} className={cn(card, "flex flex-col p-6", i === 0 && "ring-2 ring-brand-wine")}>
                {i === 0 && <span className="mb-3 self-start rounded-pill bg-brand-yellow px-3 py-1 text-[13px] font-extrabold">Mais assinado</span>}
                <h2 className="font-display-italic text-[28px] font-black">{p.name}</h2>
                <p className="mt-1"><span className="text-[30px] font-black tabular-nums">{formatBRL(p.price)}</span><span className="text-[15px] text-text-secondary"> por mês</span></p>
                <ul className="mt-4 flex flex-col gap-1.5 text-[15px]">{p.basket.map((b) => <li key={b} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-text-success" aria-hidden />{b}</li>)}</ul>
                <ul className="mt-4 flex flex-col gap-1 border-t border-border-divider pt-3 text-[14px] text-text-secondary">{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
                <Button className="mt-6" variant={i === 0 ? "primary" : "secondary"} onClick={() => setChoosing(p.id)}>Assinar {p.name}</Button>
              </motion.article>
            ))}
          </div>
        </>
      )}
    </AccountFrame>
  );
}
