"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, MessageCircle, Send, Store, Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Banner, Button, NavBar, RouteMap, OrderSteps, SpeedStripes, ProductImage, SectionTitle, Sheet, StatusBadge, cn, ease, formatBRL, useToast,
} from "@ds/components";
import { orderTotals, productById, store, type Order } from "../data";
import { useCliente } from "../store";
import { stepIndex, stepsFor } from "./OrdersScreen";

function useSeconds(start: number | undefined) {
  const [s, setS] = useState(start ?? 0);
  useEffect(() => {
    if (start === undefined) return;
    setS(start);
    const id = setInterval(() => setS((x) => Math.max(0, x - 1)), 1000);
    return () => clearInterval(id);
  }, [start]);
  return s;
}

type Msg = { from: "eu" | "loja"; text: string; time: string };
const seedChat: Msg[] = [
  { from: "loja", text: "Oi! Aqui é o Marcos, estou separando o seu pedido.", time: "10:51" },
  { from: "loja", text: "O café da marca que você escolheu acabou. Mandei uma sugestão de troca aí no pedido.", time: "10:55" },
];

function ChatSheet({ order, open, onClose }: { order: Order; open: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>(order.id === "4827" ? seedChat : [{ from: "loja", text: "Oi! Pedido recebido. Qualquer dúvida sobre os itens, é só chamar.", time: "agora" }]);
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const closed = order.chat === "encerrado";
  useEffect(() => end.current?.scrollIntoView({ block: "end" }), [msgs, open]);
  const send = () => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "eu", text: text.trim(), time: "agora" }]);
    setText("");
    setTimeout(() => setMsgs((m) => [...m, { from: "loja", text: "Combinado! Já anotei aqui.", time: "agora" }]), 1400);
  };
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Fale com o separador"
      height="tall"
      footer={
        closed ? (
          <p className="pb-2 text-center text-[15px] text-text-secondary">Chat encerrado. Ele fecha quando o pedido sai da loja.</p>
        ) : (
          <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input
              aria-label="Mensagem para o separador"
              placeholder="Escreva sua mensagem"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="h-12 min-w-0 flex-1 rounded-pill bg-surface-sunken px-4 text-[17px] outline-none ring-[1.5px] ring-inset ring-border-field focus:ring-2 focus:ring-brand-wine"
            />
            <button type="submit" aria-label="Enviar" disabled={!text.trim()} className="flex size-12 shrink-0 items-center justify-center rounded-pill bg-brand-red text-text-on-brand disabled:opacity-40">
              <Send className="size-5" aria-hidden />
            </button>
          </form>
        )
      }
    >
      <p className="text-center text-caption text-text-secondary">Pedido nº {order.id} · separador Marcos</p>
      <ul className="mt-4 space-y-2" aria-live="polite">
        {msgs.map((m, i) => (
          <motion.li key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease }} className={cn("flex", m.from === "eu" ? "justify-end" : "justify-start")}>
            <div className={cn("max-w-[78%] rounded-lg px-3.5 py-2 text-[15px] leading-[21px]", m.from === "eu" ? "rounded-br-sm bg-brand-wine text-text-on-brand" : "rounded-bl-sm bg-surface-sunken")}>
              <span className="sr-only">{m.from === "eu" ? "Você" : "Separador"}: </span>
              {m.text}
              <span className={cn("ml-2 text-[12px]", m.from === "eu" ? "text-text-on-brand/80" : "text-text-secondary")}>{m.time}</span>
            </div>
          </motion.li>
        ))}
      </ul>
      {closed && <p className="mt-6 text-center text-[15px] text-text-secondary">Conversa só para leitura.</p>}
      <div ref={end} />
    </Sheet>
  );
}

export function OrderScreen({ id }: { id: string }) {
  const { state } = useCliente();
  const order = state.orders.find((o) => o.id === id);
  // O pedido pode sumir enquanto a tela sai de cena (ex.: lista recarregada).
  return order ? <OrderView order={order} /> : <div className="h-full bg-surface-base" />;
}

function OrderView({ order }: { order: Order }) {
  const { dispatch } = useCliente();
  const toast = useToast();
  const id = order.id;
  const [chat, setChat] = useState(false);
  const left = useSeconds(order.pending?.seconds);
  const { subtotal, total } = orderTotals(order);
  const idx = stepIndex(order);
  const steps = stepsFor(order).map((s, i) => ({ ...s, time: order.times[i] }));
  const pending = order.pending;
  const pendingProduct = pending && productById(pending.itemId);
  const pendingItem = pending && order.items.find((i) => i.id === pending.itemId);

  const accept = () => {
    if (!pending) return;
    dispatch({ type: "order", id, patch: { pending: undefined, items: order.items.map((i) => (i.id === pending.itemId ? { ...i, status: "trocado", substitute: pending.suggestion } : i)) } });
    toast({ message: "Troca aceita. O separador já foi avisado.", duration: 2600 });
  };
  const remove = () => {
    if (!pending || !pendingProduct || !pendingItem) return;
    const back = pendingProduct.price * pendingItem.qty;
    dispatch({ type: "order", id, patch: { pending: undefined, refund: (order.refund ?? 0) + back, items: order.items.map((i) => (i.id === pending.itemId ? { ...i, status: "removido" } : i)) } });
    toast({ message: `${pendingProduct.name} removido. ${formatBRL(back)} voltam pelo Pix.`, duration: 3200 });
  };
  const payPix = () => {
    dispatch({ type: "lastOrder", id });
    dispatch({ type: "pixView", value: "aguardando" });
    dispatch({ type: "sheet", sheet: "confirmacao" });
  };

  return (
    <div className="relative flex h-full flex-col bg-surface-base pt-[var(--top-inset)]">
      <NavBar title={`Pedido nº ${order.id}`} onBack={() => dispatch({ type: "back" })} />
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-[calc(var(--bottom-inset)+24px)]">
        {/* Situação */}
        <section className="pt-3" aria-label="Situação do pedido">
          <StatusBadge status={order.status} />
          <motion.h1 initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease }} className="mt-3 flex items-center gap-2 font-display-italic text-[28px] font-black leading-8">
            {order.when}
            {order.status !== "cancelado" && <SpeedStripes size={26} animate />}
          </motion.h1>
          <p className="mt-1 text-[15px] text-text-secondary">
            {order.date} · {order.mode === "retirada" ? `Retirada em ${store.name}` : "Entrega em Rua das Acácias, 120"}
          </p>
        </section>

        {order.mode === "entrega" && !["cancelado", "aguardando"].includes(order.status) && (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.1 }} className="mt-4" aria-label="Rota da entrega">
            <RouteMap
              progress={{ pago: 0, preparando: 0, saiu: 0.38, entregue: 1, pronto: 1, aguardando: 0, cancelado: 0 }[order.status]}
              live={order.status === "saiu"}
              eta={order.status === "saiu" ? "Chega em 8 min" : order.status === "entregue" ? "Entregue" : "Separando na loja"}
              label={order.status === "entregue" ? "Mapa: pedido entregue em casa" : order.status === "saiu" ? "Mapa: entregador a caminho da sua casa, cerca de 8 minutos" : "Mapa: pedido sendo separado na loja"}
            />
            {order.status === "saiu" && (
              <div className="mt-3 flex items-center gap-3 rounded-md p-3 ring-[1.5px] ring-inset ring-border-divider">
                <span aria-hidden className="flex size-11 items-center justify-center rounded-pill bg-brand-yellow font-display-italic text-[17px] font-black">RS</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-extrabold">Rafael está a caminho</p>
                  <p className="text-caption text-text-secondary">Moto vermelha · placa ABC1D23</p>
                </div>
                <Button size="sm" variant="secondary" onClick={() => toast({ message: "Ligação de mentira: no protótipo ninguém atende.", duration: 2400 })}>Ligar</Button>
              </div>
            )}
          </motion.section>
        )}
        {order.status === "aguardando" && (
          <Banner tone="warning" title="Falta pagar o Pix." className="mt-4" action={<Button size="sm" onClick={payPix}>Pagar com Pix</Button>}>
            A separação começa assim que o banco confirmar.
          </Banner>
        )}
        {order.status === "cancelado" && <Banner tone="danger" title="Pedido cancelado." className="mt-4">{order.canceledNote}</Banner>}
        {order.status === "pronto" && (
          <section className="mt-4 rounded-lg bg-surface-brand p-5 text-center" aria-labelledby="codigo">
            <p id="codigo" className="text-[15px] font-bold">Mostre no balcão de retirada</p>
            <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.15 }} className="mt-1 font-display-italic text-[44px] font-black leading-[48px] tracking-wide text-brand-wine">AV-{order.id}</motion.p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[15px]"><Store className="size-4" aria-hidden />{store.street}</p>
            <p className="text-caption text-text-secondary">{store.hours}</p>
          </section>
        )}

        {/* Item em falta */}
        <AnimatePresence initial={false}>
          {pending && pendingProduct && (
            <motion.section
              key="falta"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease }}
              className="overflow-hidden"
              aria-labelledby="falta-t"
            >
              <div className="mt-4 rounded-lg bg-status-warning-tint p-4 ring-[1.5px] ring-inset ring-brand-yellow">
                <div className="flex items-center justify-between gap-2">
                  <h2 id="falta-t" className="text-[17px] font-extrabold">Faltou um item</h2>
                  <span className="flex items-center gap-1 text-[15px] font-extrabold tabular-nums" role="timer" aria-label={`Responda em ${Math.floor(left / 60)} minutos e ${left % 60} segundos`}>
                    <Timer className="size-4" aria-hidden />
                    {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1 text-[15px] leading-[21px]">
                  O <strong>{pendingProduct.name.toLowerCase()}</strong> acabou na loja. Sem resposta, a troca sugerida segue no pedido.
                </p>
                <div className="mt-3 flex items-center gap-3 rounded-md bg-surface-base p-3">
                  <ProductImage icon={pendingProduct.icon} name={pending.suggestion.name} iconSize={22} className="w-14! shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-caption font-bold text-text-secondary">Sugestão de troca</p>
                    <p className="text-[15px] font-bold leading-5">{pending.suggestion.name}</p>
                    <p className="text-caption text-text-secondary">
                      {pending.suggestion.unit} · {formatBRL(pending.suggestion.price)}{" "}
                      ({pending.suggestion.price > pendingProduct.price ? "+" : "−"}{formatBRL(Math.abs(pending.suggestion.price - pendingProduct.price))})
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button variant="secondary" className="flex-1" onClick={remove}>Remover</Button>
                  <Button className="flex-1" onClick={accept}>Aceitar a troca</Button>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Etapas */}
        {idx >= 0 && (
          <section className="mt-6" aria-labelledby="etapas">
            <SectionTitle id="etapas">Etapas</SectionTitle>
            <div className="mt-3">
              <OrderSteps steps={steps} current={idx} orientation="vertical" />
            </div>
          </section>
        )}

        {/* Chat */}
        {order.status !== "cancelado" && (
          <button type="button" onClick={() => setChat(true)} className="mt-6 flex w-full items-center gap-3 rounded-md p-4 text-left ring-[1.5px] ring-inset ring-border-divider active:bg-surface-sunken">
            <span className="flex size-10 items-center justify-center rounded-pill bg-surface-brand"><MessageCircle className="size-5 text-brand-wine" aria-hidden /></span>
            <span className="flex-1">
              <span className="block text-[17px] font-extrabold">Fale com o separador</span>
              <span className="block text-caption text-text-secondary">{order.chat === "encerrado" ? "Chat encerrado · ver conversa" : order.status === "preparando" ? "Marcos está separando agora" : "Tire dúvidas sobre os itens"}</span>
            </span>
            <ChevronRight className="size-5 text-text-secondary" aria-hidden />
          </button>
        )}

        {/* Itens */}
        <section className="mt-6" aria-labelledby="itens">
          <SectionTitle id="itens" aside={<span className="text-caption text-text-secondary">{order.items.length} itens</span>}>Itens</SectionTitle>
          <ul className="mt-2 divide-y divide-border-divider">
            {order.items.map((it) => {
              const p = productById(it.id);
              const removed = it.status === "removido";
              const name = it.substitute?.name ?? p.name;
              const price = (it.substitute?.price ?? p.price) * it.qty;
              return (
                <li key={it.id} className="flex items-center gap-3 py-3">
                  <ProductImage icon={p.icon} name={name} iconSize={20} className={cn("w-12! shrink-0", removed && "opacity-50")} />
                  <div className="min-w-0 flex-1">
                    {it.status === "trocado" && <span className="mb-0.5 inline-block rounded-sm bg-brand-yellow px-1.5 text-[12px] font-extrabold leading-5">Substituto</span>}
                    <p className={cn("text-[15px] leading-5", removed && "text-text-secondary line-through")}>{it.qty} × {name}</p>
                    {it.status === "trocado" && <p className="text-caption text-text-secondary">No lugar de {p.name.toLowerCase()}</p>}
                    {removed && <p className="text-caption font-bold text-text-secondary">Removido · {formatBRL(p.price * it.qty)} devolvido</p>}
                  </div>
                  <span className={cn("text-[15px] tabular-nums", removed && "text-text-secondary line-through")}>{formatBRL(price)}</span>
                </li>
              );
            })}
          </ul>
          <dl className="mt-2 space-y-1 border-t border-border-divider pt-3 text-[15px]">
            <div className="flex justify-between"><dt className="text-text-secondary">Produtos</dt><dd className="tabular-nums">{formatBRL(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-text-secondary">{order.mode === "retirada" ? "Retirada" : "Entrega"}</dt><dd className={cn("tabular-nums", order.fee === 0 && "font-bold text-text-success")}>{order.fee === 0 ? "Grátis" : formatBRL(order.fee)}</dd></div>
            {order.refund ? <div className="flex justify-between font-bold text-text-success"><dt>Valor devolvido</dt><dd className="tabular-nums">{formatBRL(order.refund)}</dd></div> : null}
            <div className="flex items-baseline justify-between pt-1"><dt className="text-[17px] font-extrabold">Total</dt><dd className="font-display-italic text-[22px] font-black tabular-nums">{formatBRL(total)}</dd></div>
            <div className="flex justify-between"><dt className="text-text-secondary">Pagamento</dt><dd>{order.payment === "pix" ? "Pix" : order.payment === "cartao" ? "Cartão" : "Dinheiro"}{order.payment !== "pix" && (order.mode === "retirada" ? " no balcão" : " na entrega")}</dd></div>
          </dl>
        </section>
      </div>
      <ChatSheet order={order} open={chat} onClose={() => setChat(false)} />
    </div>
  );
}
