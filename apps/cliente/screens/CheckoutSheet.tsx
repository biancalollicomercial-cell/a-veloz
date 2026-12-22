"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Banknote, CalendarClock, CreditCard, Lock, MapPin, QrCode, Store, Truck } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Banner, Button, Chip, EmptyState, OptionCard, SectionTitle, Sheet, Skeleton, TextField, cn, ease, formatBRL, useToast,
} from "@ds/components";
import { deliveryAddress, deliveryFee, maskCpf, OUTSIDE_CEP, slotDays, store, validCpf, type Mode, type Order, type Payment } from "../data";
import { totals, useCliente } from "../store";

const modes: Array<{ id: Mode; title: string; detail: string; icon: typeof Truck }> = [
  { id: "rapida", title: "Entrega rápida", detail: "Hoje, em até 1 hora", icon: Truck },
  { id: "agendada", title: "Entrega agendada", detail: "Você escolhe o dia e a hora", icon: CalendarClock },
  { id: "retirada", title: "Retirar na loja", detail: `${store.street} · pronto em cerca de 1 hora`, icon: Store },
];

let orderSeq = 4831;

export function CheckoutSheet() {
  const { state, dispatch } = useCliente();
  const open = state.sheet === "checkout";
  const view = state.checkoutView;
  const t = totals(state.cart, state.coupon);
  const user = state.user;
  const toast = useToast();

  const noCep = view === "semCep";
  const noSlots = view === "semHorarios";
  const [booting, setBooting] = useState(false);
  const [mode, setMode] = useState<Mode>("rapida");
  const [day, setDay] = useState(slotDays[0].id);
  const [slot, setSlot] = useState<string | null>(null);
  const [cpf, setCpf] = useState("");
  const [cpfError, setCpfError] = useState<string>();
  const [slotError, setSlotError] = useState<string>();
  const [missing, setMissing] = useState<"trocar" | "remover">("trocar");
  const [pay, setPay] = useState<Payment>("pix");
  const [sending, setSending] = useState(false);
  const cpfRef = useRef<HTMLInputElement>(null);
  const showCpf = () => setTimeout(() => cpfRef.current?.scrollIntoView({ block: "center", behavior: "smooth" }), 60);

  // Cada abertura simula a busca de horários e taxas.
  useEffect(() => {
    if (!open) return;
    setBooting(true);
    setSlot(null);
    setSlotError(undefined);
    setMode(noCep ? "retirada" : "rapida");
    if (view === "cpfInvalido") {
      setCpf("123.456.789-00");
      setCpfError("CPF inválido. Confira os 11 números; os dois últimos não batem com os primeiros.");
    } else {
      setCpf(user?.cpf ?? "");
      setCpfError(undefined);
    }
    const id = setTimeout(() => {
      setBooting(false);
      if (view === "cpfInvalido") setTimeout(() => cpfRef.current?.scrollIntoView({ block: "center" }), 50);
    }, 700);
    return () => clearTimeout(id);
  }, [open, view, noCep, user?.cpf]);

  const fee = t.freeShipping && mode !== "retirada" ? 0 : deliveryFee[mode];
  const total = t.total + fee;
  const days = useMemo(() => slotDays.find((d) => d.id === day)!, [day]);
  const loading = booting || view === "carregando";
  const close = () => dispatch({ type: "sheet", sheet: null });

  const confirm = () => {
    let ok = true;
    if (!validCpf(cpf)) {
      setCpfError(cpf.replace(/\D/g, "").length < 11 ? "Digite os 11 números do CPF. Ele vai na nota fiscal." : "CPF inválido. Confira os 11 números; os dois últimos não batem com os primeiros.");
      ok = false;
      showCpf();
    }
    if (mode === "agendada" && !slot) {
      setSlotError("Escolha um horário para a entrega.");
      ok = false;
    }
    if (!ok) return;
    setSending(true);
    setTimeout(() => {
      const id = String(orderSeq++);
      const order: Order = {
        id,
        date: "Hoje, agora",
        mode: mode === "retirada" ? "retirada" : "entrega",
        status: pay === "pix" ? "aguardando" : "preparando",
        payment: pay,
        items: Object.entries(state.cart).map(([pid, qty]) => ({ id: pid, qty })),
        fee,
        coupon: t.couponOff || undefined,
        when: mode === "rapida" ? "Chega em até 1 hora" : mode === "agendada" ? `${days.label}, ${slot}` : "Pronto em cerca de 1 hora",
        times: pay === "pix" ? [] : ["agora"],
        chat: "aberto",
        ifMissing: missing,
      };
      dispatch({ type: "user", patch: { cpf: maskCpf(cpf) } });
      dispatch({ type: "pixView", value: "aguardando" });
      dispatch({ type: "placeOrder", order });
      dispatch({ type: "sheet", sheet: "confirmacao" });
      setSending(false);
    }, 900);
  };

  if (!user)
    return (
      <Sheet open={open} onClose={close} title="Finalizar compra">
        <EmptyState
          pose="apresentando"
          title="Entre para finalizar."
          action={
            <Button block size="lg" onClick={() => { dispatch({ type: "afterLogin", sheet: "checkout" }); dispatch({ type: "openAuth", mode: "entrar" }); }}>
              Entrar
            </Button>
          }
        >
          Seu carrinho fica guardado. Depois de entrar, você volta direto para cá.
        </EmptyState>
      </Sheet>
    );

  return (
    <Sheet
      open={open}
      onClose={close}
      title="Finalizar compra"
      height="tall"
      footer={
        <div>
          <dl className="mb-3 space-y-1 text-[15px]">
            <div className="flex justify-between"><dt className="text-text-secondary">Produtos</dt><dd className="tabular-nums">{formatBRL(t.total)}</dd></div>
            <div className="flex justify-between">
              <dt className="text-text-secondary">{mode === "retirada" ? "Retirada" : "Entrega"}</dt>
              <dd className={cn("tabular-nums", fee === 0 && "font-bold text-text-success")}>{loading ? "—" : fee === 0 ? "Grátis" : formatBRL(fee)}</dd>
            </div>
          </dl>
          <Button size="lg" block disabled={loading} loading={sending} loadingLabel="Enviando pedido…" icon={<Lock className="size-4" aria-hidden />} onClick={confirm}>
            Fazer pedido · {formatBRL(total)}
          </Button>
        </div>
      }
    >
      {loading ? (
        <div aria-label="Carregando opções de entrega" className="space-y-3 pt-1">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-[64px] w-full rounded-md" />
          <Skeleton className="h-[64px] w-full rounded-md" />
          <Skeleton className="h-[64px] w-full rounded-md" />
          <Skeleton className="mt-6 h-6 w-1/3" />
          <Skeleton className="h-[72px] w-full rounded-md" />
          <p className="pt-2 text-center text-caption text-text-secondary">Carregando opções de entrega…</p>
        </div>
      ) : (
        <div className="space-y-8 pt-1">
          {/* 1. Como receber */}
          <section aria-labelledby="ck-receber">
            <SectionTitle id="ck-receber">Como receber</SectionTitle>
            {noSlots && (
              <Banner tone="warning" title="Sem horários para agendar nos próximos 3 dias." className="mt-3">
                A agenda lotou. A entrega rápida e a retirada continuam valendo para hoje.
              </Banner>
            )}
            {noCep && (
              <Banner tone="warning" title={`Ainda não entregamos no CEP ${OUTSIDE_CEP.replace("-", "\u2011")}.`} className="mt-3">
                Você pode retirar na loja, sem custo.
              </Banner>
            )}
            <div className="mt-3 space-y-2" role="radiogroup" aria-labelledby="ck-receber">
              {modes.map((m) => (
                <OptionCard
                  key={m.id}
                  name="modo"
                  value={m.id}
                  checked={mode === m.id}
                  onChange={(v) => { setMode(v as Mode); setSlotError(undefined); }}
                  title={m.title}
                  detail={noSlots && m.id === "agendada" ? "Sem horários disponíveis" : m.detail}
                  icon={m.icon}
                  disabled={(noCep && m.id !== "retirada") || (noSlots && m.id === "agendada")}
                  aside={t.freeShipping || m.id === "retirada" ? <span className="text-text-success">Grátis</span> : formatBRL(deliveryFee[m.id])}
                />
              ))}
            </div>

            <AnimatePresence initial={false}>
              {mode === "agendada" && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.24, ease }} className="overflow-hidden">
                    <div className="pt-4">
                      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="group" aria-label="Dia da entrega">
                        {slotDays.map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            aria-pressed={day === d.id}
                            onClick={() => { setDay(d.id); setSlot(null); }}
                            className={cn("flex min-w-[92px] flex-col items-start rounded-md px-3 py-2 text-left ring-inset", day === d.id ? "bg-brand-wine text-text-on-brand" : "ring-[1.5px] ring-border-field")}
                          >
                            <span className="text-[15px] font-extrabold">{d.label}</span>
                            <span className={cn("text-caption", day === d.id ? "text-text-on-brand" : "text-text-secondary")}>{d.date}</span>
                          </button>
                        ))}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={`Horários de ${days.label}`}>
                        {days.slots.map((h) => (
                          <Chip key={h} label={h} selected={slot === h} onClick={() => { setSlot(h); setSlotError(undefined); }} />
                        ))}
                      </div>
                      {slotError && <p className="mt-2 text-[15px] text-text-danger" role="alert">{slotError}</p>}
                    </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>

          {/* 2. Endereço */}
          {mode !== "retirada" ? (
            <section aria-labelledby="ck-end">
              <SectionTitle id="ck-end" aside={<Button variant="ghost" size="sm" onClick={() => toast({ message: "Cadastrar outros endereços entra numa próxima rodada.", duration: 2600 })}>Trocar</Button>}>Endereço de entrega</SectionTitle>
              <div className="mt-3 flex gap-3 rounded-md bg-surface-sunken p-4">
                <MapPin className="mt-0.5 size-5 shrink-0" aria-hidden />
                <p className="text-[15px] leading-[21px]">
                  <strong className="font-extrabold">{deliveryAddress.street}</strong>
                  <br />
                  {deliveryAddress.district}, {deliveryAddress.city}
                  <br />
                  <span className="text-text-secondary">CEP {deliveryAddress.cep} · preenchido pelo CEP</span>
                </p>
              </div>
            </section>
          ) : (
            <section aria-labelledby="ck-loja">
              <SectionTitle id="ck-loja">Onde retirar</SectionTitle>
              <div className="mt-3 flex gap-3 rounded-md bg-surface-sunken p-4">
                <Store className="mt-0.5 size-5 shrink-0" aria-hidden />
                <p className="text-[15px] leading-[21px]">
                  <strong className="font-extrabold">{store.name}</strong>
                  <br />
                  {store.street}
                  <br />
                  <span className="text-text-secondary">{store.hours}</span>
                </p>
              </div>
            </section>
          )}

          {/* 3. Contato e CPF */}
          <section aria-labelledby="ck-contato">
            <SectionTitle id="ck-contato">Contato e CPF</SectionTitle>
            <p className="mt-2 text-[15px]">
              {user.name}
              <br />
              <span className="text-text-secondary">{user.phone ?? user.email}</span>
            </p>
            <TextField
              ref={cpfRef}
              className="mt-3"
              label="CPF"
              hint="Obrigatório para a nota fiscal. Fica salvo no seu perfil."
              inputMode="numeric"
              autoComplete="off"
              placeholder="000.000.000-00"
              value={cpf}
              error={cpfError}
              onChange={(e) => { setCpf(maskCpf(e.target.value)); setCpfError(undefined); }}
              onBlur={() => cpf && !validCpf(cpf) && setCpfError(cpf.replace(/\D/g, "").length < 11 ? `Faltam ${11 - cpf.replace(/\D/g, "").length} números no CPF.` : "CPF inválido. Confira os 11 números; os dois últimos não batem com os primeiros.")}
            />
          </section>

          {/* 4. Se faltar algum item */}
          <section aria-labelledby="ck-falta">
            <SectionTitle id="ck-falta">Se faltar algum item</SectionTitle>
            <div className="mt-3 space-y-2" role="radiogroup" aria-labelledby="ck-falta">
              <OptionCard name="falta" value="trocar" checked={missing === "trocar"} onChange={() => setMissing("trocar")} title="Me avisar e sugerir uma troca" detail="O separador manda a sugestão aqui no app. Você aceita ou remove." />
              <OptionCard name="falta" value="remover" checked={missing === "remover"} onChange={() => setMissing("remover")} title="Remover e devolver o valor" detail="O valor do item volta pela mesma forma de pagamento." />
            </div>
          </section>

          {/* 5. Pagamento */}
          <section aria-labelledby="ck-pag">
            <SectionTitle id="ck-pag">Pagamento</SectionTitle>
            <div className="mt-3 space-y-2" role="radiogroup" aria-labelledby="ck-pag">
              <OptionCard name="pag" value="pix" checked={pay === "pix"} onChange={() => setPay("pix")} icon={QrCode} title="Pix" detail="Aprovação na hora. O código aparece depois do pedido." />
              <OptionCard name="pag" value="cartao" checked={pay === "cartao"} onChange={() => setPay("cartao")} icon={CreditCard} title={mode === "retirada" ? "Cartão no balcão" : "Cartão na entrega"} detail="Débito ou crédito na maquininha" />
              <OptionCard name="pag" value="dinheiro" checked={pay === "dinheiro"} onChange={() => setPay("dinheiro")} icon={Banknote} title={mode === "retirada" ? "Dinheiro no balcão" : "Dinheiro na entrega"} detail="Avise no chat se precisar de troco" />
            </div>
          </section>
        </div>
      )}
    </Sheet>
  );
}
