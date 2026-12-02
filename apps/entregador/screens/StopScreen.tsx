"use client";
import { motion } from "framer-motion";
import { CircleCheck, MessageSquareQuote, Navigation, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Banner, Button, NavBar, OptionCard, OtpInput, Segmented, Sheet, cn, ease, useToast } from "@ds/components";
import { incidentTypes, maskMoney, payLabel, type IncidentType } from "../data";
import { useEntregador } from "../store";
import { InfoRow, money, ProtoNote } from "./shared";

function useStop() {
  const { state } = useEntregador();
  const top = state.stack[state.stack.length - 1];
  const id = top?.id ?? state.route?.stops.find((s) => state.stops[s.id]?.state === "falta")?.id;
  const stop = state.route?.stops.find((s) => s.id === id);
  return { stop, status: stop ? state.stops[stop.id] : undefined };
}

/** 6. Parada: pedido, cliente e as ações na ordem real da entrega (cobrar, confirmar, ou registrar problema). */
export function StopScreen({ id }: { id: string }) {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const r = state.route;
  const s = r?.stops.find((x) => x.id === id);
  if (!r || !s) return <div className="h-full bg-surface-base" />;
  const st = state.stops[s.id];
  const notStarted = state.phase === "coletar";
  const charge = s.pay !== "app";
  const needsPay = charge && !st.paid;
  const open = st.state === "falta";
  const outside = (what: string) => toast({ message: `${what} abre fora do protótipo.`, duration: 2400 });

  return (
    <div className="flex h-full flex-col bg-surface-base pt-[var(--safe-top)]">
      <NavBar title={`Parada ${s.n} de ${r.stops.length}`} onBack={() => dispatch({ type: "back" })} />
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-6">
        <div className="px-4 pt-2">
          <p className="text-[15px] font-bold text-text-secondary">Pedido {s.order}</p>
          <h1 className="text-[28px] font-extrabold leading-8">{s.customer}</h1>
          <p className="mt-1 text-[17px] leading-6">
            {s.address}
            {s.complement && `, ${s.complement}`}
          </p>
          <p className="text-[15px] text-text-secondary">{s.district}</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 px-4">
          <Button variant="secondary" size="lg" icon={<Navigation className="size-5" aria-hidden />} onClick={() => outside("O app de mapas")}>
            Navegar
          </Button>
          <Button variant="secondary" size="lg" icon={<Phone className="size-5" aria-hidden />} onClick={() => outside(`A ligação para ${s.phone}`)}>
            Ligar
          </Button>
        </div>

        {s.notes && (
          <div className="mx-4 mt-4 flex gap-3 rounded-md bg-status-warning-tint p-4">
            <MessageSquareQuote className="mt-0.5 size-5 shrink-0 text-brand-earth" aria-hidden />
            <div>
              <p className="text-[13px] font-extrabold uppercase tracking-wide text-brand-earth">Observação do cliente</p>
              <p className="mt-0.5 text-[17px] leading-6">{s.notes}</p>
            </div>
          </div>
        )}

        <div className="px-4">
          {notStarted && (
            <Banner tone="info" title="A rota ainda não começou" className="mt-4">
              Colete os pedidos na loja e toque em “Peguei tudo, iniciar rota” na aba Rota.
            </Banner>
          )}
          {st.state === "entregue" && (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.3, ease }}>
              <Banner tone="success" title={`Entregue às ${st.at}`} className="mt-4">
                Código conferido. Nada mais a fazer nesta parada.
              </Banner>
            </motion.div>
          )}
          {st.state === "problema" && (
            <Banner tone="danger" title="Não foi possível entregar" className="mt-4">
              {incidentTypes.find((x) => x.id === st.incident)?.label}. Leve os volumes de volta para a loja.
            </Banner>
          )}
          {st.paid && st.state === "falta" && (
            <Banner tone="success" title="Pagamento registrado" className="mt-4">
              {st.paid.method === "dinheiro"
                ? `Dinheiro: recebido ${money(st.paid.received)}, troco ${money(st.paid.received - s.amount)}.`
                : `Cartão: ${money(s.amount)} aprovado na maquininha.`}{" "}
              Agora é só confirmar a entrega com o código.
            </Banner>
          )}
        </div>

        <div className="mx-4 mt-4 divide-y divide-border-divider overflow-hidden rounded-md ring-1 ring-inset ring-border-divider">
          <InfoRow label="Prazo" value={s.deadline} strong />
          <InfoRow label="Previsão de chegada" value={s.eta} />
          <InfoRow label="Volumes" value={s.volumes} />
          <InfoRow label="Distância" value={s.distance} />
          <InfoRow label="Pagamento" value={payLabel[s.pay]} />
          {charge && <InfoRow label="Valor a cobrar" value={<span className="font-display-italic text-[22px] font-black text-brand-wine">{money(s.amount)}</span>} />}
        </div>
      </div>

      {open && (
        <div className="shrink-0 border-t border-border-divider bg-surface-base px-4 pb-[var(--bottom-inset)] pt-3">
          {needsPay ? (
            <Button size="lg" block disabled={notStarted} onClick={() => dispatch({ type: "patch", patch: { sheet: "pagamento", sheetDemo: null } })}>
              Registrar pagamento · {money(s.amount)}
            </Button>
          ) : (
            <Button size="lg" block disabled={notStarted} onClick={() => dispatch({ type: "patch", patch: { sheet: "codigo", sheetDemo: null } })}>
              Confirmar entrega
            </Button>
          )}
          <button type="button" disabled={notStarted} onClick={() => dispatch({ type: "patch", patch: { sheet: "problema", sheetDemo: null } })} className="mt-1 h-11 w-full text-[17px] font-bold text-text-danger underline underline-offset-4 disabled:text-text-secondary disabled:no-underline">
            Problema na entrega
          </button>
        </div>
      )}
    </div>
  );
}

/** 7. Registrar pagamento: dinheiro (com troco calculado) ou cartão. */
export function PaymentSheet() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const { stop } = useStop();
  const open = state.sheet === "pagamento" && !!stop;
  const [method, setMethod] = useState<"dinheiro" | "cartao">("dinheiro");
  const [raw, setRaw] = useState("");
  useEffect(() => {
    if (!open || !stop) return;
    setMethod(stop.pay === "cartao" ? "cartao" : "dinheiro");
    setRaw(state.sheetDemo === "menor" ? "8000" : "");
  }, [open, stop, state.sheetDemo]);
  if (!stop) return null;
  const total = stop.amount;
  const { n: received, text } = maskMoney(raw);
  const short = method === "dinheiro" && !!raw && received < total;
  const change = received - total;
  const close = () => dispatch({ type: "patch", patch: { sheet: null } });
  const save = () => {
    dispatch({ type: "stop", id: stop.id, patch: { paid: { method, received: method === "cartao" ? total : received } } });
    close();
    toast({ message: method === "dinheiro" ? `Pagamento registrado. Troco de ${money(change)}.` : "Pagamento no cartão registrado.", duration: 2600 });
  };
  const quick = [total, Math.ceil(total / 10) * 10, Math.ceil(total / 50) * 50, 100].filter((v, i, a) => v >= total && a.indexOf(v) === i).slice(0, 3);

  return (
    <Sheet
      open={open}
      onClose={close}
      title="Registrar pagamento"
      footer={
        <Button size="lg" block disabled={method === "dinheiro" && (!raw || short)} onClick={save}>
          {method === "dinheiro" ? "Registrar dinheiro" : "Pagamento aprovado na maquininha"}
        </Button>
      }
    >
      <p className="text-[15px] text-text-secondary">Pedido {stop.order} · {stop.customer}</p>
      <p className="mt-1 text-[15px] font-bold">Total a cobrar</p>
      <p className="font-display-italic text-[40px] font-black leading-[44px] text-brand-wine">{money(total)}</p>

      <div className="mt-4">
        <Segmented label="Forma de pagamento" value={method} onChange={setMethod} options={[{ id: "dinheiro", label: "Dinheiro" }, { id: "cartao", label: "Cartão" }]} />
      </div>

      {method === "dinheiro" ? (
        <div className="mt-5">
          <label htmlFor="pg-recebido" className="text-[15px] font-bold">Valor recebido</label>
          <div className={cn("mt-1 flex h-14 items-center gap-2 rounded-sm px-4 ring-inset", short ? "ring-2 ring-status-danger" : "ring-[1.5px] ring-border-field focus-within:ring-2 focus-within:ring-brand-wine")}>
            <span className="text-[20px] font-bold text-text-secondary">R$</span>
            <input
              id="pg-recebido"
              inputMode="numeric"
              value={text}
              placeholder="0,00"
              aria-invalid={short || undefined}
              aria-describedby="pg-troco"
              onChange={(e) => setRaw(e.target.value.replace(/\D/g, ""))}
              className="min-w-0 flex-1 bg-transparent text-[24px] font-extrabold tabular-nums outline-none placeholder:text-text-secondary"
            />
          </div>
          <div className="mt-2 flex gap-2">
            {quick.map((v) => (
              <button key={v} type="button" onClick={() => setRaw(String(Math.round(v * 100)))} className="h-10 flex-1 rounded-pill bg-surface-sunken text-[15px] font-bold ring-1 ring-inset ring-border-divider active:bg-border-divider">
                {v === total ? "Valor exato" : money(v)}
              </button>
            ))}
          </div>
          <div id="pg-troco" aria-live="polite" className="mt-4 min-h-[64px]">
            {short ? (
              <p className="rounded-md bg-status-danger-tint p-3 text-[17px] font-bold text-text-danger">
                Faltam {money(total - received)}. O valor recebido é menor que o total.
              </p>
            ) : raw ? (
              <motion.p key={change} initial={{ scale: 0.96 }} animate={{ scale: 1 }} className="flex items-baseline justify-between rounded-md bg-status-success-tint p-3">
                <span className="text-[17px] font-bold">Troco</span>
                <span className="font-display-italic text-[30px] font-black text-text-success">{money(change)}</span>
              </motion.p>
            ) : null}
          </div>
        </div>
      ) : (
        <p className="mt-5 flex gap-3 rounded-md bg-surface-sunken p-4 text-[17px] leading-6">
          <CircleCheck className="mt-0.5 size-5 shrink-0" aria-hidden />
          Passe {money(total)} na maquininha. Registre só depois que aparecer “aprovado”.
        </p>
      )}
    </Sheet>
  );
}

/** 8. Código de entrega: os 4 números que o cliente informa. */
export function CodeSheet() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const { stop } = useStop();
  const open = state.sheet === "codigo" && !!stop;
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  useEffect(() => {
    if (!open) return;
    const demo = state.sheetDemo === "errado";
    setCode(demo ? "1234" : "");
    setWrong(demo);
  }, [open, state.sheetDemo]);
  if (!stop || !state.route) return null;
  const route = state.route;
  const close = () => dispatch({ type: "patch", patch: { sheet: null } });
  const confirm = () => {
    if (code !== stop.code) return setWrong(true);
    dispatch({ type: "stop", id: stop.id, patch: { state: "entregue", at: stop.eta } });
    close();
    dispatch({ type: "back" });
    const after = route.stops.find((x) => x.id !== stop.id && state.stops[x.id]?.state === "falta");
    toast({ message: after ? `Entrega ${stop.n} confirmada. Próxima: ${after.customer.split(" ")[0]}, ${after.address}.` : "Última entrega confirmada!", duration: 3000 });
  };

  return (
    <Sheet
      open={open}
      onClose={close}
      title="Código de entrega"
      footer={
        <Button size="lg" block disabled={code.length < 4} onClick={confirm}>
          Confirmar entrega
        </Button>
      }
    >
      <p className="text-[17px] leading-6">
        Peça para <strong>{stop.customer.split(" ")[0]}</strong> o código de 4 números. Ele aparece no app e no e-mail do pedido {stop.order}.
      </p>
      <div className="mx-auto mt-5 max-w-[280px]">
        <OtpInput length={4} label="Código de entrega, 4 números" value={code} onChange={(v) => { setCode(v); setWrong(false); }} error={wrong} />
      </div>
      <div aria-live="assertive" className="mt-3 min-h-12">
        {wrong && <p className="rounded-md bg-status-danger-tint p-3 text-[15px] font-bold leading-5 text-text-danger">Código errado. Peça para o cliente conferir o número no app.</p>}
      </div>
      <ProtoNote>No protótipo, o código desta parada é {stop.code}.</ProtoNote>
    </Sheet>
  );
}

/** 9. Problema na entrega: tipo, descrição e “Não foi possível entregar”. */
export function ProblemSheet() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const { stop } = useStop();
  const open = state.sheet === "problema" && !!stop;
  const [type, setType] = useState<IncidentType | null>(null);
  const [text, setText] = useState("");
  useEffect(() => {
    if (open) {
      setType(null);
      setText("");
    }
  }, [open]);
  if (!stop) return null;
  const close = () => dispatch({ type: "patch", patch: { sheet: null } });
  const save = () => {
    if (!type) return;
    dispatch({ type: "stop", id: stop.id, patch: { state: "problema", incident: type } });
    close();
    dispatch({ type: "back" });
    toast({ message: type === "acidente" ? "Registrado. A loja foi avisada." : "Registrado. Leve os volumes de volta para a loja.", duration: 3200 });
  };
  return (
    <Sheet
      open={open}
      onClose={close}
      title="Problema na entrega"
      height="tall"
      footer={
        <Button variant="danger" size="lg" block disabled={!type} onClick={save}>
          Não foi possível entregar
        </Button>
      }
    >
      <p className="text-[15px] text-text-secondary">Pedido {stop.order} · {stop.customer}</p>
      <fieldset className="mt-3">
        <legend className="text-[17px] font-extrabold">O que aconteceu?</legend>
        <div className="mt-2 flex flex-col gap-2">
          {incidentTypes.map((x) => (
            <OptionCard key={x.id} name="incidente" value={x.id} checked={type === x.id} onChange={(v) => setType(v as IncidentType)} title={x.label} />
          ))}
        </div>
      </fieldset>
      {type === "acidente" && (
        <Banner tone="danger" title="Você está bem?" className="mt-3">
          Se alguém se machucou, ligue 192 antes de qualquer coisa.
        </Banner>
      )}
      <label htmlFor="incidente-texto" className="mt-4 block text-[17px] font-extrabold">
        Descrição
      </label>
      <textarea
        id="incidente-texto"
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Conte o que aconteceu, se ajudar a loja"
        className="mt-1 w-full resize-none rounded-sm px-3 py-2.5 text-[17px] outline-none ring-[1.5px] ring-inset ring-border-field placeholder:text-text-secondary focus:ring-2 focus:ring-brand-wine"
      />
    </Sheet>
  );
}
