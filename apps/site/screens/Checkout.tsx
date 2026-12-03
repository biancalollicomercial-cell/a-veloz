"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Banknote, CalendarClock, Copy, CreditCard, Lock, MapPin, PackageCheck, QrCode, RefreshCw, Store, Truck, UserRound } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Banner, Button, EmptyState, Float, Mascot, OptionCard, SpeedBurst, SpeedStripes, StatusBadge, cn, ease, formatBRL, useToast,
} from "@ds/components";
import { FakeQr } from "@cliente/screens/ConfirmationSheet";
import { deliveryAddress, deliveryFee, maskCpf, orderTotals, slotDays, store, validCpf, type Mode, type Order, type Payment } from "../data";
import { Container, Crumbs, S } from "../Shell";
import { useCart, useSite } from "../store";
import { Summary } from "./Shop";

const modes: Array<{ id: Mode; title: string; detail: string; icon: typeof Truck }> = [
  { id: "rapida", title: "Entrega rápida", detail: "Hoje, em até 1 hora", icon: Truck },
  { id: "agendada", title: "Entrega agendada", detail: "Você escolhe o dia e a hora", icon: CalendarClock },
  { id: "retirada", title: "Retirar na loja", detail: `${store.street} · pronto em cerca de 1 hora`, icon: Store },
];

/** No site existe uma opção a mais: cartão pago na hora, pela página. */
type SitePay = Payment | "cartaoSite";

const field =
  "h-12 w-full rounded-sm bg-surface-base px-3 text-[16px] ring-1 ring-inset ring-border-field focus:outline-none focus:ring-2 focus:ring-brand-wine aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-status-danger";

let orderSeq = 4849;

function Section({ n, title, children, id }: { n: number; title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} aria-labelledby={`sec-${n}`} className="rounded-lg bg-surface-base p-5 shadow-1 ring-1 ring-inset ring-border-divider md:p-6">
      <h2 id={`sec-${n}`} className="flex items-center gap-3 text-[20px] font-extrabold">
        <span aria-hidden className="flex size-8 items-center justify-center rounded-pill bg-brand-wine text-[15px] text-text-on-brand">{n}</span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function useCountdown(active: boolean, from: number) {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    if (!active) return;
    setLeft(from);
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [active, from]);
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
}

/* ====================== Finalizar compra ====================== */
export function CheckoutPage() {
  const { state, set } = useSite();
  const [mode, setMode] = useState<Mode>("rapida");
  const c = useCart(mode);
  const [day, setDay] = useState(slotDays[0].id);
  const [slot, setSlot] = useState<string | null>(null);
  const [slotErr, setSlotErr] = useState<string>();
  const [complement, setComplement] = useState("Apto 32");
  const [cpf, setCpf] = useState(state.user?.cpf ?? "");
  const [cpfErr, setCpfErr] = useState<string>();
  const [missing, setMissing] = useState<"trocar" | "remover">("trocar");
  const [pay, setPay] = useState<SitePay>("pix");
  const [card, setCard] = useState({ number: "", name: "", exp: "", cvv: "" });
  const [cardErr, setCardErr] = useState<Partial<Record<keyof typeof card, string>>>({});
  const [change, setChange] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const cpfRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const days = useMemo(() => slotDays.find((d) => d.id === day)!, [day]);
  const fee = mode === "retirada" ? 0 : c.fee;
  const total = c.subtotal - c.discount + fee;
  const where = mode === "retirada" ? "no balcão" : "na entrega";

  if (state.lastOrder) return <ResultView />;

  if (!c.lines.length)
    return (
      <Container className="py-12">
        <div className="mx-auto max-w-[560px] rounded-xl bg-surface-base py-6 shadow-1 ring-1 ring-inset ring-border-divider">
          <EmptyState pose="carrinho" title="Não tem nada para finalizar" action={<Button block onClick={() => (location.href = `${S}/#ofertas`)}>Ver ofertas da semana</Button>}>
            Seu carrinho está vazio. Escolha os produtos e volte aqui para pagar.
          </EmptyState>
        </div>
      </Container>
    );

  if (!state.user)
    return (
      <Container className="py-12">
        <div className="mx-auto max-w-[560px] rounded-xl bg-surface-base py-6 shadow-1 ring-1 ring-inset ring-border-divider">
          <EmptyState pose="apresentando" title="Entre para finalizar" action={<Link href={`${S}/conta/entrar?volta=checkout`} className="block"><Button block size="lg">Entrar com e-mail ou celular</Button></Link>}>
            Seu carrinho fica guardado. Depois de entrar, você volta direto para cá.
          </EmptyState>
        </div>
      </Container>
    );

  const maskCard = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  const maskExp = (v: string) => v.replace(/\D/g, "").slice(0, 4).replace(/(\d{2})(\d)/, "$1/$2");

  const submit = () => {
    let ok = true;
    let first: HTMLElement | null = null;
    if (mode === "agendada" && !slot) {
      setSlotErr("Escolha um horário para a entrega.");
      ok = false;
    }
    if (!validCpf(cpf)) {
      setCpfErr(cpf.replace(/\D/g, "").length < 11 ? "Digite os 11 números do CPF. Ele vai na nota fiscal." : "CPF inválido. Confira os 11 números; os dois últimos não batem com os primeiros.");
      ok = false;
      first = first ?? cpfRef.current;
    }
    if (pay === "cartaoSite") {
      const e: typeof cardErr = {};
      if (card.number.replace(/\D/g, "").length < 16) e.number = "Digite os 16 números do cartão.";
      if (card.name.trim().split(/\s+/).length < 2) e.name = "Escreva o nome como aparece no cartão.";
      const [mm, yy] = card.exp.split("/").map(Number);
      if (!mm || mm > 12 || !yy || yy < 26) e.exp = "Validade inválida. Use mês e ano, como 08/29.";
      if (card.cvv.length < 3) e.cvv = "O código tem 3 números, no verso.";
      setCardErr(e);
      if (Object.keys(e).length) {
        ok = false;
        first = first ?? cardRef.current;
      }
    }
    if (!ok) {
      first?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    setFailed(false);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      if (state.demo === "erro") {
        setFailed(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const id = String(orderSeq++);
      const payment: Payment = pay === "cartaoSite" ? "cartao" : pay;
      const order: Order = {
        id,
        date: "Hoje, agora",
        mode: mode === "retirada" ? "retirada" : "entrega",
        status: pay === "pix" ? "aguardando" : "preparando",
        payment,
        items: c.lines.map((l) => ({ id: l.product.id, qty: l.qty })),
        fee,
        coupon: c.discount || undefined,
        when: mode === "rapida" ? "Chega em até 1 hora" : mode === "agendada" ? `${days.label}, ${slot}` : "Pronto em cerca de 1 hora",
        times: pay === "pix" ? [] : ["agora"],
        chat: "aberto",
        ifMissing: missing,
      };
      set({
        orders: [order, ...state.orders],
        cart: {},
        coupon: null,
        lastOrder: id,
        result: pay === "pix" ? "pixPendente" : "cartao",
        cardOnSite: pay === "cartaoSite" ? [...state.cardOnSite, id] : state.cardOnSite,
        user: { ...state.user!, cpf: maskCpf(cpf) },
      });
      window.scrollTo({ top: 0 });
    }, 1100);
  };

  return (
    <Container>
      <Crumbs items={[["Início", ""], ["Carrinho", "/carrinho"], ["Finalizar compra"]]} />
      <h1 className="mt-3 font-display-italic text-[36px] font-black">Finalizar compra</h1>
      <p className="mt-1 flex items-center gap-2 text-[15px] text-text-secondary"><Lock className="size-4" aria-hidden />Pagamento protegido. Você confere tudo antes de enviar.</p>

      <AnimatePresence>
        {failed && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5" role="alert">
            <Banner tone="danger" title="Não conseguimos enviar o pedido." action={<Button size="sm" variant="secondary" icon={<RefreshCw className="size-4" aria-hidden />} onClick={submit}>Tentar de novo</Button>}>
              A conexão caiu no meio do caminho. Nada foi cobrado e o seu carrinho continua aqui.
            </Banner>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        <div className="flex flex-col gap-5">
          <Section n={1} title="Como você quer receber">
            <div className="flex flex-col gap-3" role="radiogroup" aria-label="Forma de receber">
              {modes.map((m) => (
                <OptionCard
                  key={m.id}
                  name="modo"
                  value={m.id}
                  checked={mode === m.id}
                  onChange={(v) => { setMode(v as Mode); setSlotErr(undefined); }}
                  title={m.title}
                  detail={m.detail}
                  icon={m.icon}
                  aside={<span className={cn("text-[14px] font-bold", (m.id === "retirada" || c.fee === 0) && "text-text-success")}>{m.id === "retirada" || c.fee === 0 ? "Grátis" : formatBRL(deliveryFee[m.id])}</span>}
                />
              ))}
            </div>
            <AnimatePresence initial={false}>
              {mode === "agendada" && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25, ease }} className="overflow-hidden">
                  <div className="pt-5">
                    <p className="text-[15px] font-bold">Dia</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {slotDays.map((d) => (
                        <button key={d.id} type="button" aria-pressed={day === d.id} onClick={() => { setDay(d.id); setSlot(null); }} className={cn("rounded-md px-4 py-2 text-left ring-1 ring-inset", day === d.id ? "bg-surface-brand ring-2 ring-brand-wine" : "ring-border-field hover:bg-surface-sunken")}>
                          <span className="block text-[15px] font-extrabold">{d.label}</span>
                          <span className="block text-[13px] text-text-secondary">{d.date}</span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-4 text-[15px] font-bold">Horário</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {days.slots.map((s) => (
                        <button key={s} type="button" aria-pressed={slot === s} onClick={() => { setSlot(s); setSlotErr(undefined); }} className={cn("h-10 rounded-pill px-4 text-[15px] font-bold ring-1 ring-inset", slot === s ? "bg-brand-wine text-text-on-brand ring-brand-wine" : "ring-border-field hover:bg-surface-sunken")}>
                          {s}
                        </button>
                      ))}
                    </div>
                    {slotErr && <p role="alert" className="mt-2 text-[14px] font-bold text-text-danger">{slotErr}</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Section>

          <Section n={2} title={mode === "retirada" ? "Onde retirar" : "Endereço de entrega"}>
            {mode === "retirada" ? (
              <div className="flex items-start gap-3 rounded-md bg-surface-sunken p-4">
                <Store className="mt-0.5 size-5 shrink-0 text-brand-wine" aria-hidden />
                <div>
                  <p className="text-[16px] font-bold">{store.name}</p>
                  <p className="text-[15px] text-text-secondary">{store.street} · {store.hours}</p>
                  <p className="mt-1 text-[14px]">Avisamos por e-mail e no site quando estiver no balcão.</p>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-[1fr_220px]">
                <div className="flex items-start gap-3 rounded-md bg-surface-sunken p-4">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand-wine" aria-hidden />
                  <div>
                    <p className="text-[16px] font-bold">{deliveryAddress.street}</p>
                    <p className="text-[15px] text-text-secondary">{deliveryAddress.district} · {deliveryAddress.city} · CEP {deliveryAddress.cep}</p>
                  </div>
                </div>
                <div>
                  <label htmlFor="compl" className="text-[15px] font-bold">Complemento</label>
                  <input id="compl" value={complement} onChange={(e) => setComplement(e.target.value)} placeholder="Apto, bloco, referência" className={cn(field, "mt-1.5")} />
                </div>
              </div>
            )}
          </Section>

          <Section n={3} title="Seus dados">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex items-center gap-3 rounded-md bg-surface-sunken p-4">
                <UserRound className="size-5 shrink-0 text-brand-wine" aria-hidden />
                <div className="min-w-0">
                  <p className="text-[16px] font-bold">{state.user.name}</p>
                  <p className="truncate text-[15px] text-text-secondary">{state.user.email ?? state.user.phone}</p>
                </div>
              </div>
              <div>
                <label htmlFor="cpf" className="text-[15px] font-bold">CPF na nota</label>
                <input
                  ref={cpfRef}
                  id="cpf"
                  inputMode="numeric"
                  value={cpf}
                  onChange={(e) => { setCpf(maskCpf(e.target.value)); setCpfErr(undefined); }}
                  onBlur={() => { if (cpf && !validCpf(cpf)) setCpfErr("CPF inválido. Confira os 11 números; os dois últimos não batem com os primeiros."); }}
                  placeholder="000.000.000-00"
                  aria-invalid={!!cpfErr}
                  aria-describedby="cpf-msg"
                  className={cn(field, "mt-1.5")}
                />
                <p id="cpf-msg" aria-live="polite" className={cn("mt-1.5 text-[14px]", cpfErr ? "font-bold text-text-danger" : "text-text-secondary")}>
                  {cpfErr ?? "Para testar, use 529.982.247-25."}
                </p>
              </div>
            </div>
            <fieldset className="mt-5">
              <legend className="text-[15px] font-bold">Se faltar algum produto</legend>
              <div className="mt-2 grid gap-3 md:grid-cols-2">
                <OptionCard name="falta" value="trocar" checked={missing === "trocar"} onChange={() => setMissing("trocar")} title="Sugerir uma troca" detail="O separador avisa e você aceita ou recusa." />
                <OptionCard name="falta" value="remover" checked={missing === "remover"} onChange={() => setMissing("remover")} title="Tirar do pedido" detail="O valor do item volta para você." />
              </div>
            </fieldset>
          </Section>

          <Section n={4} title="Pagamento" id="pagamento">
            <div className="flex flex-col gap-3" role="radiogroup" aria-label="Forma de pagamento">
              <OptionCard name="pag" value="pix" checked={pay === "pix"} onChange={() => setPay("pix")} icon={QrCode} title="Pix" detail="Aprovação na hora. O código aparece depois do pedido." />
              <OptionCard name="pag" value="cartaoSite" checked={pay === "cartaoSite"} onChange={() => setPay("cartaoSite")} icon={CreditCard} title="Cartão de crédito pelo site" detail="Paga agora e não precisa de maquininha." />
              <AnimatePresence initial={false}>
                {pay === "cartaoSite" && (
                  <motion.div ref={cardRef} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25, ease }} className="overflow-hidden">
                    <div className="rounded-md bg-surface-sunken p-4">
                      <p className="mb-3 rounded-sm bg-status-warning-tint px-3 py-2 text-[14px] font-bold">Protótipo: não digite um cartão de verdade. Qualquer número de 16 dígitos serve.</p>
                      <div className="grid gap-3 md:grid-cols-2">
                        <CardField id="cc-num" label="Número do cartão" value={card.number} err={cardErr.number} onChange={(v) => setCard({ ...card, number: maskCard(v) })} placeholder="0000 0000 0000 0000" inputMode="numeric" className="md:col-span-2" />
                        <CardField id="cc-name" label="Nome no cartão" value={card.name} err={cardErr.name} onChange={(v) => setCard({ ...card, name: v.toUpperCase() })} placeholder="MARINA LOPES" className="md:col-span-2" />
                        <CardField id="cc-exp" label="Validade" value={card.exp} err={cardErr.exp} onChange={(v) => setCard({ ...card, exp: maskExp(v) })} placeholder="MM/AA" inputMode="numeric" />
                        <CardField id="cc-cvv" label="Código de segurança" value={card.cvv} err={cardErr.cvv} onChange={(v) => setCard({ ...card, cvv: v.replace(/\D/g, "").slice(0, 3) })} placeholder="123" inputMode="numeric" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <OptionCard name="pag" value="cartao" checked={pay === "cartao"} onChange={() => setPay("cartao")} icon={CreditCard} title={`Cartão ${where}`} detail="Débito ou crédito na maquininha." />
              <OptionCard name="pag" value="dinheiro" checked={pay === "dinheiro"} onChange={() => setPay("dinheiro")} icon={Banknote} title={`Dinheiro ${where}`} detail="Diga se precisa de troco." />
              <AnimatePresence initial={false}>
                {pay === "dinheiro" && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <label htmlFor="troco" className="text-[15px] font-bold">Troco para quanto?</label>
                    <input id="troco" inputMode="decimal" value={change} onChange={(e) => setChange(e.target.value.replace(/[^\d,]/g, ""))} placeholder={`Ex.: ${Math.ceil(total / 50) * 50},00`} className={cn(field, "mt-1.5 max-w-[240px]")} />
                    <p className="mt-1.5 text-[14px] text-text-secondary">Deixe em branco se vai pagar o valor certinho.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Section>
        </div>

        <Summary mode={mode} onGo={submit} loading={sending} go={`Fazer pedido · ${formatBRL(total)}`}>
          <ul className="mt-4 flex flex-col gap-1 border-t border-border-divider pt-3 text-[14px] text-text-secondary">
            {c.lines.map((l) => (
              <li key={l.product.id} className="flex justify-between gap-3"><span className="truncate">{l.qty}× {l.product.name}</span><span className="tabular-nums">{formatBRL(l.product.price * l.qty)}</span></li>
            ))}
          </ul>
          <Link href={`${S}/carrinho`} className="mt-2 inline-block text-[14px] font-bold underline underline-offset-4">Mudar itens no carrinho</Link>
        </Summary>
      </div>
    </Container>
  );
}

function CardField({ id, label, value, err, onChange, placeholder, inputMode, className }: { id: string; label: string; value: string; err?: string; onChange: (v: string) => void; placeholder: string; inputMode?: "numeric"; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[15px] font-bold">{label}</label>
      <input id={id} value={value} inputMode={inputMode} autoComplete="off" onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-invalid={!!err} aria-describedby={`${id}-msg`} className={cn(field, "mt-1.5")} />
      {err && <p id={`${id}-msg`} className="mt-1 text-[14px] font-bold text-text-danger">{err}</p>}
    </div>
  );
}

/* ====================== Resultado (mesma página) ====================== */
function ResultView() {
  const { state, set, dispatch } = useSite();
  const toast = useToast();
  const router = useRouter();
  const order = state.orders.find((o) => o.id === state.lastOrder);
  const r = state.result;
  const waiting = r === "pixPendente";
  const clock = useCountdown(waiting, 30 * 60);

  // No protótipo o banco confirma sozinho depois de alguns segundos.
  useEffect(() => {
    if (!waiting || !order) return;
    const id = setTimeout(() => {
      set({ result: "pixPago" });
      dispatch({ type: "order", id: order.id, patch: { status: "pago", times: ["agora"] } });
    }, 15000);
    return () => clearTimeout(id);
  }, [waiting, order, set, dispatch]);

  if (!order) return null;
  const { total } = orderTotals(order);
  const where = order.mode === "retirada" ? "no balcão" : "na entrega";
  const code = `00020126580014BR.GOV.BCB.PIX0136aveloz-prototipo-${order.id}5204000053039865802BR5913AVELOZ TESTE6009SAO PAULO62070503***6304A1B2`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(code); } catch {}
    toast({ message: "Código Pix copiado. Cole no app do seu banco.", duration: 2600 });
  };
  const track = () => router.push(`${S}/conta/pedidos/${order.id}`);
  const onSite = state.cardOnSite.includes(order.id);
  const status = r === "pixPago" ? "pago" : r === "cartao" ? "preparando" : r === "pixExpirado" ? "aguardando" : order.status;

  return (
    <Container className="py-8">
      <div className="mx-auto max-w-[880px]">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-surface-base px-5 py-4 shadow-1 ring-1 ring-inset ring-border-divider">
          <div>
            <p className="text-[18px] font-extrabold">Pedido nº {order.id}</p>
            <p className="text-[15px] text-text-secondary">Total {formatBRL(total)} · {order.when}</p>
          </div>
          <StatusBadge status={status} />
        </div>

        <AnimatePresence mode="wait">
          {r === "pixPendente" && (
            <motion.div key="pend" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} className="mt-5 grid gap-6 rounded-xl bg-surface-base p-6 shadow-1 ring-1 ring-inset ring-border-divider md:grid-cols-[auto_1fr] md:p-8">
              <div className="flex flex-col items-center gap-3">
                <div className="rounded-lg p-3 ring-1 ring-inset ring-border-divider"><FakeQr seed={order.id} size={220} /></div>
                <p className="text-[14px] text-text-secondary">QR fictício, só para o protótipo.</p>
              </div>
              <div>
                <h1 className="font-display-italic text-[32px] font-black leading-9">Falta só o Pix</h1>
                <p className="mt-2 text-[16px] text-text-secondary">Abra o app do seu banco e leia o QR, ou copie o código abaixo. A separação começa assim que o pagamento cair.</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-pill bg-status-warning-tint px-4 py-2 text-[15px] font-bold" role="timer" aria-live="off">
                  Código vale por <span className="tabular-nums">{clock}</span>
                </p>
                <div className="mt-4 flex gap-2">
                  <input readOnly value={code} aria-label="Código Pix copia e cola" className={cn(field, "font-mono text-[13px] text-text-secondary")} onFocus={(e) => e.currentTarget.select()} />
                  <Button onClick={copy} icon={<Copy className="size-4" aria-hidden />}>Copiar</Button>
                </div>
                <p className="mt-4 flex items-center gap-2 text-[14px] text-text-secondary"><RefreshCw className="size-4 motion-safe:animate-spin [animation-duration:3s]" aria-hidden />Esta página atualiza sozinha quando o pagamento chegar.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={track}>Acompanhar pedido</Button>
                </div>
              </div>
            </motion.div>
          )}

          {r === "pixExpirado" && (
            <motion.div key="exp" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-5 rounded-xl bg-surface-base p-6 shadow-1 ring-1 ring-inset ring-border-divider md:p-8">
              <div className="flex flex-col items-center text-center">
                <Mascot pose="pensativo" size={150} />
                <h1 className="mt-3 font-display-italic text-[30px] font-black">O código Pix venceu</h1>
                <p className="mt-2 max-w-[46ch] text-[16px] text-text-secondary">Passaram os 30 minutos e nada foi cobrado. Seu pedido continua guardado: gere um código novo ou pague {where}.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Button icon={<RefreshCw className="size-4" aria-hidden />} onClick={() => set({ result: "pixPendente" })}>Gerar novo Pix</Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      dispatch({ type: "order", id: order.id, patch: { payment: "cartao", status: "preparando", times: ["agora"] } });
                      set({ result: "cartao" });
                    }}
                  >
                    Pagar com cartão {where}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}

          {(r === "pixPago" || r === "cartao") && (
            <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.32, ease }} className="mt-5 flex flex-col items-center rounded-xl bg-surface-base p-8 text-center shadow-1 ring-1 ring-inset ring-border-divider">
              <motion.div className="relative" initial={{ scale: 0.3, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 12 }}>
                <Float amount={5}><Mascot pose="guepardo-de-bone-vermelho-fazendo-joinha" size={180} /></Float>
                <SpeedBurst trigger={order.id + r} onMount radius={130} count={14} />
              </motion.div>
              <SpeedStripes size={40} animate className="mt-2" />
              <h1 className="mt-3 font-display-italic text-[34px] font-black leading-10">{r === "pixPago" ? "Pagamento confirmado!" : "Pedido feito!"}</h1>
              <p className="mt-2 max-w-[44ch] text-[16px] text-text-secondary">
                {order.mode === "retirada" ? "Avisamos por e-mail e aqui no site quando estiver pronto para retirar." : `${order.when}. A gente avisa cada etapa por e-mail e em Minha conta.`}
              </p>
              {r === "cartao" && (
                <p className="mt-3 text-[16px] font-bold">
                  {onSite ? "Pago com cartão de crédito pelo site." : `Pagamento ${order.payment === "dinheiro" ? "em dinheiro" : "com cartão"} ${where}.`}
                </p>
              )}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button size="lg" icon={<PackageCheck className="size-5" aria-hidden />} onClick={track}>Acompanhar pedido</Button>
                <Button size="lg" variant="secondary" onClick={() => { set({ lastOrder: null }); router.push(S); }}>Voltar às compras</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Container>
  );
}
