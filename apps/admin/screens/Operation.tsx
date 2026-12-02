"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertTriangle, ArrowRight, Check, CircleAlert, Clock, MapPin, Phone, Radio, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  BarList, Card, ChartFrame, ColumnChart, DeskButton, DeskField, Mascot, MiniTable, Modal, PageHeader, Pill, RouteMap, Select, SpeedStripes, StatTile, StatusBadge, Table,
  cn, ease, inputClass, statusMeta, textareaClass, useToast, type OrderStatus,
} from "@ds/components";
import {
  bestSellers, courierStateLabel, customerById, itemsCount, nextStep, orderTotal, ordersDays, payLabel, productById, products, revenueDays, staff, today, type AdminOrder,
} from "../data";
import { useAdmin } from "../store";
import { Empty, minutesUntil, money, num, SkeletonRows } from "./ui";

/* ====================== 1. Dashboard ====================== */
export function DashboardPage() {
  const { state } = useAdmin();
  const router = useRouter();
  const { set } = useAdmin();
  const [range, setRange] = useState<7 | 14>(14);
  const me = staff[state.role!];
  const low = state.stock.filter((s) => s.active && s.qty < s.min);
  const live = {
    separar: state.orders.filter((o) => (o.status === "pago" || o.status === "preparando") && !o.packed).length,
    despacho: state.routes.length,
    rota: state.couriers.filter((c) => c.state === "rota").length,
    ocorrencias: state.incidents.length,
  };
  const rev = revenueDays.slice(-range);
  const recent = [...state.orders].sort((a, b) => b.created.localeCompare(a.created)).slice(0, 6);
  const pct = (a: number, b: number) => Math.round(((a - b) / b) * 1000) / 10;
  const k = (v: number) => (v >= 1000 ? `${(v / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : String(v));

  return (
    <div className="flex flex-col gap-6">
      {/* faixa de marca: o agora da loja */}
      <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }} className="relative overflow-hidden rounded-lg bg-brand-red px-6 py-5 text-white" aria-label="Agora na loja">
        <div aria-hidden className="pointer-events-none absolute -right-10 top-0 h-full w-72 -skew-x-[18deg] bg-white/[0.06]" />
        <div className="relative flex flex-wrap items-end justify-between gap-6 pr-0 md:pr-40">
          <div>
            <p className="text-[14px] font-bold text-white/85">Quarta, 2 de dezembro · atualizado às 12:10</p>
            <h1 className="mt-1 flex items-center gap-2 font-display-italic text-[34px] font-black leading-10">
              Boa tarde, {me.name.split(" ")[0]}
              <SpeedStripes size={30} animate />
            </h1>
          </div>
          <dl className="flex flex-wrap gap-2">
            {[
              ["Para separar", live.separar, "/admin/separacao"],
              ["Rotas sem entregador", live.despacho, "/admin/despacho"],
              ["Entregadores em rota", live.rota, "/admin/despacho"],
              ["Ocorrências", live.ocorrencias, "/admin/despacho"],
            ].map(([l, v, href]) => (
              <Link key={l as string} href={href as string} className="min-w-[128px] rounded-md bg-white/12 px-3 py-2 transition-colors hover:bg-white/20">
                <dt className="text-[12px] font-bold text-white/85">{l}</dt>
                <dd className="font-display-italic text-[26px] font-black leading-8">{v}</dd>
              </Link>
            ))}
          </dl>
        </div>
        <Mascot pose="orgulhoso" size={150} className="absolute -bottom-6 right-4 hidden md:block" />
      </motion.section>

      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Período dos gráficos">
        <span className="text-[14px] font-bold text-text-secondary">Período</span>
        {([7, 14] as const).map((r) => (
          <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)} className={cn("h-9 rounded-pill px-3.5 text-[14px] font-bold ring-1 ring-inset", range === r ? "bg-brand-graphite text-white ring-brand-graphite" : "bg-surface-base ring-border-divider hover:bg-surface-sunken")}>
            Últimos {r} dias
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatTile label="Faturamento hoje" value={money(today.revenue)} delta={pct(today.revenue, today.yRevenueSameHour)} deltaLabel="vs ontem até 12h" />
        <StatTile label="Pedidos hoje" value={today.orders} delta={pct(today.orders, today.yOrdersSameHour)} deltaLabel="vs ontem até 12h" />
        <StatTile label="Ticket médio" value={money(today.ticket)} delta={pct(today.ticket, today.yTicket)} deltaLabel="vs ontem" />
        <StatTile label="Entregas no prazo" value={`${today.onTime}%`} delta={pct(today.onTime, today.yOnTime)} deltaLabel="vs ontem" />
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <ChartFrame
          className="xl:col-span-2"
          title="Faturamento por dia"
          subtitle={`Últimos ${range} dias. Hoje vai até 12:10.`}
          table={<MiniTable head={["Dia", "Faturamento"]} rows={rev.map((d) => [d.label, money(d.value)])} />}
        >
          <ColumnChart key={range} data={rev} format={money} axisFormat={(v) => `R$ ${k(v)}`} label={`Faturamento por dia nos últimos ${range} dias`} highlight={rev.length - 1} />
        </ChartFrame>
        <ChartFrame title="Mais vendidos" subtitle="Faturamento nos últimos 7 dias" table={<MiniTable head={["Produto", "Faturamento"]} rows={bestSellers.map((b) => [productById(b.id).name, money(b.revenue)])} />}>
          <BarList label="Produtos mais vendidos" format={(v) => `R$ ${k(Math.round(v))}`} data={bestSellers.map((b) => ({ label: productById(b.id).name, value: b.revenue, detail: `${num(b.units)} unidades` }))} />
        </ChartFrame>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card title="Alertas de estoque" action={<Link href="/admin/estoque" className="text-[14px] font-bold underline underline-offset-4">Ver estoque</Link>}>
          {low.length ? (
            <ul className="flex flex-col divide-y divide-border-divider">
              {low.map((s) => {
                const p = productById(s.id);
                return (
                  <li key={s.id} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="min-w-0">
                      <span className="block truncate text-[14px] font-bold">{p.name}</span>
                      <span className="text-[13px] text-text-secondary">Mínimo {s.min}</span>
                    </span>
                    <Pill tone={s.qty === 0 ? "danger" : "warning"} icon={AlertTriangle}>{s.qty === 0 ? "Zerado" : `${s.qty} em estoque`}</Pill>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="py-4 text-[14px] text-text-secondary">Tudo acima do mínimo.</p>
          )}
        </Card>
        <Card title="Pedidos recentes" className="xl:col-span-2" pad={false} action={<Link href="/admin/pedidos" className="text-[14px] font-bold underline underline-offset-4">Ver todos</Link>}>
          <Table caption="Pedidos recentes" head={["Pedido", "Cliente", "Feito às", { label: "Total", align: "right" }, "Status"]}>
            {recent.map((o) => (
              <tr
                key={o.id}
                className="cursor-pointer hover:bg-surface-sunken"
                onClick={() => {
                  set({ search: o.id });
                  router.push("/admin/pedidos");
                }}
              >
                <td className="font-extrabold">{o.id}</td>
                <td>{customerById(o.customer).name}</td>
                <td className="tabular-nums">{o.created}</td>
                <td className="text-right tabular-nums">{money(orderTotal(o))}</td>
                <td>
                  <StatusBadge status={o.status} />
                </td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
    </div>
  );
}

/* ====================== 2. Pedidos ====================== */
const statusOrder: OrderStatus[] = ["aguardando", "pago", "preparando", "saiu", "pronto", "entregue", "cancelado"];

export function OrdersPage() {
  const { state, set, dispatch } = useAdmin();
  const toast = useToast();
  const [q, setQ] = useState(state.search);
  const [filter, setFilter] = useState<OrderStatus | "todos">("todos");
  const [open, setOpen] = useState<string | null>(null);
  const [cancel, setCancel] = useState<string | null>(null);
  useEffect(() => {
    if (!state.search) return;
    setQ(state.search);
    const exact = state.orders.find((o) => o.id === state.search.trim());
    if (exact) setOpen(exact.id);
    set({ search: "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.search]);

  const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const list = useMemo(() => {
    if (state.demo === "vazio") return [];
    const t = norm(q.trim());
    return state.orders.filter((o) => {
      const c = customerById(o.customer);
      const hit = !t || o.id.includes(t) || norm(c.name).includes(t) || c.email.includes(t);
      return hit && (filter === "todos" || o.status === filter);
    });
  }, [state.orders, state.demo, q, filter]);
  const counts = Object.fromEntries(statusOrder.map((s) => [s, state.orders.filter((o) => o.status === s).length]));
  const advance = (o: AdminOrder) => {
    const n = nextStep[o.status];
    if (!n) return;
    const done: Partial<Record<OrderStatus, string>> = { preparando: "Começou a separação", pronto: "Separado, pronto para retirar", saiu: "Saiu para entrega", entregue: "Entregue ao cliente" };
    dispatch({ type: "order", id: o.id, patch: { status: n.to }, event: done[n.to] ?? n.label });
    toast({ message: `Pedido ${o.id}: ${statusMeta[n.to].label.toLowerCase()}.`, duration: 2400 });
  };
  const loading = state.demo === "carregando";

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Pedidos" description="Busque por número, nome ou e-mail. Clique numa linha para ver tudo do pedido." />
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-[360px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar pedidos por número, nome ou e-mail" placeholder="Número, nome ou e-mail" className={cn(inputClass, "pl-9")} />
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por status">
          {(["todos", ...statusOrder] as const).map((s) => (
            <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)} className={cn("h-9 rounded-pill px-3 text-[13px] font-bold ring-1 ring-inset", filter === s ? "bg-brand-graphite text-white ring-brand-graphite" : "bg-surface-base ring-border-divider hover:bg-surface-sunken")}>
              {s === "todos" ? `Todos · ${state.orders.length}` : `${statusMeta[s].label} · ${counts[s]}`}
            </button>
          ))}
        </div>
      </div>

      <Card pad={false}>
        {!loading && !list.length ? (
          <Empty title={state.demo === "vazio" ? "Nenhum pedido ainda hoje" : "Nenhum pedido encontrado"} action={q || filter !== "todos" ? <DeskButton variant="secondary" onClick={() => { setQ(""); setFilter("todos"); }}>Limpar busca e filtro</DeskButton> : undefined}>
            {state.demo === "vazio" ? "Os pedidos do app e do site aparecem aqui assim que forem feitos." : "Confira o número ou busque pelo nome ou e-mail do cliente."}
          </Empty>
        ) : (
          <Table caption="Pedidos" head={["Pedido", "Cliente", "Feito", "Prazo", "Como recebe", "Pagamento", { label: "Total", align: "right" }, "Status", { label: "Ação", align: "right" }]}>
            {loading ? (
              <SkeletonRows cols={9} />
            ) : (
              list.map((o, i) => {
                const c = customerById(o.customer);
                const n = nextStep[o.status];
                return (
                  <motion.tr key={o.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: Math.min(i * 0.02, 0.3) }} className="cursor-pointer hover:bg-surface-sunken" onClick={() => setOpen(o.id)}>
                    <td>
                      <button type="button" className="font-extrabold underline-offset-4 hover:underline" onClick={(e) => { e.stopPropagation(); setOpen(o.id); }}>
                        {o.id}
                      </button>
                    </td>
                    <td>
                      <span className="block font-bold">{c.name}</span>
                      <span className="block text-[12px] text-text-secondary">{c.email}</span>
                    </td>
                    <td className="tabular-nums">{o.created}</td>
                    <td className="tabular-nums">{o.deadline}</td>
                    <td>{o.mode === "entrega" ? "Entrega" : "Retirada"}</td>
                    <td>{payLabel[o.pay]}</td>
                    <td className="text-right font-bold tabular-nums">{money(orderTotal(o))}</td>
                    <td>
                      <span className="flex flex-wrap items-center gap-1">
                        <StatusBadge status={o.status} />
                        {o.packed && o.status === "preparando" && <Pill tone="success">Separado</Pill>}
                        {o.lines.some((l) => l.missing) && o.status === "preparando" && <Pill tone="warning" icon={CircleAlert}>Item em falta</Pill>}
                      </span>
                    </td>
                    <td className="text-right">
                      {n && !(o.status === "preparando" && o.mode === "entrega") ? (
                        <DeskButton variant="secondary" className="h-8 px-3 text-[13px]" onClick={(e) => { e.stopPropagation(); advance(o); }}>
                          {n.label}
                        </DeskButton>
                      ) : (
                        <span className="text-[13px] text-text-secondary">Ver</span>
                      )}
                    </td>
                  </motion.tr>
                );
              })
            )}
          </Table>
        )}
      </Card>

      <OrderModal id={open} onClose={() => setOpen(null)} onCancel={(id) => setCancel(id)} onAdvance={advance} />
      <CancelModal id={cancel} onClose={() => setCancel(null)} />
    </div>
  );
}

function OrderModal({ id, onClose, onCancel, onAdvance }: { id: string | null; onClose: () => void; onCancel: (id: string) => void; onAdvance: (o: AdminOrder) => void }) {
  const { state } = useAdmin();
  const o = state.orders.find((x) => x.id === id);
  const c = o ? customerById(o.customer) : null;
  const n = o ? nextStep[o.status] : undefined;
  const canCancel = o && !["entregue", "cancelado"].includes(o.status);
  return (
    <Modal
      open={!!o}
      onClose={onClose}
      size="lg"
      title={o ? `Pedido ${o.id}` : ""}
      subtitle={o && <span className="inline-flex items-center gap-2">Feito às {o.created} · prazo {o.deadline} <StatusBadge status={o.status} /></span>}
      footer={
        o && (
          <>
            {canCancel && <DeskButton variant="danger" className="mr-auto" onClick={() => onCancel(o.id)}>Cancelar pedido</DeskButton>}
            <DeskButton variant="secondary" onClick={onClose}>Fechar</DeskButton>
            {n && !(o.status === "preparando" && o.mode === "entrega") && <DeskButton onClick={() => onAdvance(o)}>{n.label}</DeskButton>}
          </>
        )
      }
    >
      {o && c && (
        <div className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
          <div className="flex flex-col gap-5">
            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Cliente</h3>
              <p className="mt-1 text-[16px] font-extrabold">{c.name}</p>
              <p className="text-[14px]">{c.email}</p>
              <p className="flex items-center gap-1.5 text-[14px]"><Phone className="size-3.5" aria-hidden />{c.phone}</p>
              {o.mode === "entrega" ? (
                <p className="mt-1 flex items-start gap-1.5 text-[14px]"><MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden />{c.address}, {c.district}</p>
              ) : (
                <p className="mt-1 text-[14px]">Retirada no balcão da loja</p>
              )}
              {o.notes && <p className="mt-2 rounded-sm bg-status-warning-tint px-3 py-2 text-[14px]">“{o.notes}”</p>}
            </section>
            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Pagamento</h3>
              <p className="mt-1 text-[14px]">{payLabel[o.pay]}{o.status === "aguardando" && " · esperando confirmação"}</p>
              {o.courier && <p className="text-[14px]">Entregador: <strong>{o.courier}</strong> · rota {o.route}</p>}
              {o.cancelReason && <p className="mt-1 text-[14px] text-text-danger">Motivo do cancelamento: {o.cancelReason}</p>}
            </section>
            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Histórico</h3>
              <ol className="mt-2 flex flex-col gap-2 border-l-2 border-border-divider pl-4">
                {o.history.map(([t, e], i) => (
                  <li key={i} className="relative text-[14px]">
                    <span aria-hidden className={cn("absolute -left-[22px] top-1.5 size-2.5 rounded-pill ring-2 ring-surface-base", i === o.history.length - 1 ? "bg-brand-red" : "bg-border-field")} />
                    <span className="font-bold tabular-nums">{t}</span> · {e}
                  </li>
                ))}
              </ol>
            </section>
          </div>
          <section>
            <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Itens · {itemsCount(o)}</h3>
            <ul className="mt-2 divide-y divide-border-divider rounded-md ring-1 ring-inset ring-border-divider">
              {o.lines.map((l) => {
                const p = productById(l.id);
                return (
                  <li key={l.id} className="flex items-center gap-3 px-3 py-2">
                    <p.icon className="size-5 shrink-0 text-brand-wine" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className={cn("block text-[14px] font-bold", l.missing && "text-text-secondary line-through")}>{l.qty}× {p.name}</span>
                      <span className="block text-[12px] text-text-secondary">{p.unit}</span>
                      {l.missing && <span className="block text-[12px] font-bold text-text-danger">Em falta{o.substitute?.for === l.id ? ` · troca sugerida: ${o.substitute.name}` : ""}</span>}
                    </span>
                    <span className="text-[14px] tabular-nums">{money(l.missing ? 0 : p.price * l.qty)}</span>
                  </li>
                );
              })}
              <li className="flex justify-between px-3 py-2 text-[14px]"><span>Entrega</span><span className="tabular-nums">{o.fee ? money(o.fee) : "Grátis"}</span></li>
              <li className="flex justify-between bg-surface-sunken px-3 py-2.5 text-[16px] font-extrabold"><span>Total</span><span className="tabular-nums">{money(orderTotal(o))}</span></li>
            </ul>
          </section>
        </div>
      )}
    </Modal>
  );
}

const cancelReasons = ["Cliente pediu para cancelar", "Pagamento não confirmado", "Sem estoque para o pedido", "Endereço fora da área de entrega", "Outro motivo"];

function CancelModal({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { dispatch } = useAdmin();
  const toast = useToast();
  const [reason, setReason] = useState("");
  const [text, setText] = useState("");
  const [tried, setTried] = useState(false);
  useEffect(() => {
    setReason("");
    setText("");
    setTried(false);
  }, [id]);
  const needText = reason === "Outro motivo";
  const ok = !!reason && (!needText || text.trim().length >= 5);
  const full = needText ? text.trim() : text.trim() ? `${reason}. ${text.trim()}` : reason;
  return (
    <Modal
      open={!!id}
      onClose={onClose}
      size="sm"
      title={`Cancelar o pedido ${id ?? ""}?`}
      subtitle="O cliente recebe o motivo na notificação de cancelamento."
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Voltar</DeskButton>
          <DeskButton
            variant="danger"
            onClick={() => {
              setTried(true);
              if (!ok || !id) return;
              dispatch({ type: "order", id, patch: { status: "cancelado", cancelReason: full }, event: `Cancelado: ${full}` });
              toast({ message: `Pedido ${id} cancelado.`, duration: 2400 });
              onClose();
            }}
          >
            Cancelar pedido
          </DeskButton>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <DeskField label="Motivo (obrigatório)" error={tried && !reason ? "Escolha um motivo para cancelar." : undefined}>
          {(fid, d) => (
            <Select id={fid} aria-describedby={d} aria-invalid={tried && !reason} value={reason} onChange={(e) => setReason(e.target.value)}>
              <option value="">Escolha um motivo</option>
              {cancelReasons.map((r) => <option key={r}>{r}</option>)}
            </Select>
          )}
        </DeskField>
        <DeskField label={needText ? "Conte o motivo" : "Detalhe (opcional)"} error={tried && needText && text.trim().length < 5 ? "Escreva o motivo com pelo menos 5 letras." : undefined}>
          {(fid, d) => <textarea id={fid} aria-describedby={d} aria-invalid={tried && needText && text.trim().length < 5} value={text} onChange={(e) => setText(e.target.value)} className={textareaClass} />}
        </DeskField>
      </div>
    </Modal>
  );
}

/* ====================== 3. Separação ====================== */
export function SeparationPage() {
  const { state, set, dispatch } = useAdmin();
  const toast = useToast();
  const reduce = useReducedMotion();
  const [missing, setMissing] = useState<string | null>(null);
  const queue = state.demo === "filaVazia" ? [] : state.orders.filter((o) => (o.status === "pago" || o.status === "preparando") && !o.packed).sort((a, b) => a.deadline.localeCompare(b.deadline));
  const cur = queue.find((o) => o.id === state.picking) ?? queue[0];
  const done = cur ? cur.lines.filter((l) => l.picked || l.missing).length : 0;
  const lines = cur?.lines ?? [];
  const aisles = [...new Set(lines.map((l) => l.aisle))];
  const toggle = (lineId: string) => {
    if (!cur) return;
    if (cur.status === "pago") dispatch({ type: "order", id: cur.id, patch: { status: "preparando" }, event: "Começou a separação" });
    dispatch({ type: "order", id: cur.id, patch: { lines: cur.lines.map((l) => (l.id === lineId ? { ...l, picked: !l.picked } : l)) } });
  };
  const finish = () => {
    if (!cur) return;
    const ret = cur.mode === "retirada";
    dispatch({ type: "order", id: cur.id, patch: ret ? { status: "pronto", packed: true } : { status: "preparando", packed: true }, event: ret ? "Separado, pronto para retirar" : "Separado, esperando rota" });
    toast({ message: ret ? `Pedido ${cur.id} pronto para retirar. O cliente foi avisado.` : `Pedido ${cur.id} separado. Ele aparece no Despacho.`, duration: 2800 });
    const next = queue.find((o) => o.id !== cur.id);
    set({ picking: next?.id ?? null });
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Separação"
        description="Fila em tempo real, do prazo mais apertado para o mais folgado."
        actions={
          <span className="flex items-center gap-2 rounded-pill bg-surface-base px-3 py-1.5 text-[13px] font-bold ring-1 ring-inset ring-border-divider">
            <motion.span aria-hidden className="size-2.5 rounded-pill bg-status-success" animate={reduce ? undefined : { opacity: [1, 0.3, 1] }} transition={{ duration: 1.6, repeat: Infinity }} />
            Ao vivo · {queue.length} na fila
          </span>
        }
      />
      {!queue.length ? (
        <Card>
          <Empty pose="guepardo-de-bone-vermelho-fazendo-joinha" title="Fila zerada">
            Nenhum pedido esperando separação. Os novos entram aqui sozinhos, já na ordem do prazo.
          </Empty>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[340px_1fr]">
          <ol className="flex flex-col gap-2" aria-label="Fila de separação">
            {queue.map((o) => {
              const m = minutesUntil(o.deadline);
              const late = m < 0;
              const on = o.id === cur?.id;
              const c = customerById(o.customer);
              return (
                <li key={o.id}>
                  <button type="button" onClick={() => set({ picking: o.id })} aria-current={on || undefined} className={cn("w-full rounded-md bg-surface-base p-3 text-left ring-inset transition-shadow", on ? "ring-2 ring-brand-red" : "ring-1 ring-border-divider hover:ring-border-field")}>
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-extrabold">{o.id}</span>
                      <Pill tone={late ? "danger" : m <= 30 ? "warning" : "neutral"} icon={Clock}>{late ? `Atrasado ${-m} min` : `Prazo em ${m} min`}</Pill>
                    </span>
                    <span className="mt-1 block text-[14px]">{c.name} · {itemsCount(o)} itens · {o.mode === "entrega" ? "Entrega" : "Retirada"}</span>
                    <span className="mt-1 flex flex-wrap gap-1">
                      {o.status === "pago" ? <Pill>Esperando começar</Pill> : <Pill tone="brand">Separando</Pill>}
                      {o.lines.some((l) => l.missing) && <Pill tone="warning" icon={CircleAlert}>Item em falta</Pill>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {cur && (
            <Card
              title={<span>Pedido {cur.id} · {customerById(cur.customer).name}</span>}
              action={<span className="text-[14px] font-bold tabular-nums">{done} de {cur.lines.length} itens</span>}
            >
              <div className="h-2 overflow-hidden rounded-pill bg-surface-sunken" aria-hidden>
                <motion.div className="h-full rounded-pill bg-brand-red" animate={{ width: `${(done / cur.lines.length) * 100}%` }} transition={{ duration: 0.3, ease }} />
              </div>
              {cur.notes && <p className="mt-3 rounded-sm bg-status-warning-tint px-3 py-2 text-[14px]"><strong>Observação:</strong> {cur.notes}</p>}
              {cur.substitute && (
                <p className="mt-3 rounded-sm bg-surface-brand px-3 py-2 text-[14px]">
                  <strong>Troca sugerida:</strong> {cur.substitute.name}. Esperando a resposta do cliente no app.
                </p>
              )}
              {aisles.map((a) => (
                <section key={a} className="mt-4" aria-label={a}>
                  <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">{a}</h3>
                  <ul className="mt-1.5 flex flex-col gap-1.5">
                    {lines.filter((l) => l.aisle === a).map((l) => {
                      const p = productById(l.id);
                      return (
                        <li key={l.id} className={cn("flex items-center gap-3 rounded-sm px-3 py-2 ring-1 ring-inset", l.missing ? "bg-status-warning-tint ring-brand-yellow" : l.picked ? "bg-status-success-tint ring-transparent" : "bg-surface-base ring-border-divider")}>
                          <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                            <input type="checkbox" checked={!!l.picked} disabled={l.missing} onChange={() => toggle(l.id)} className="size-5 shrink-0 accent-[#1E7A46]" />
                            <span className="min-w-0">
                              <span className={cn("block text-[15px] font-bold", l.picked && "line-through decoration-2")}>{l.qty}× {p.name}</span>
                              <span className="block text-[12px] text-text-secondary">{p.unit}</span>
                            </span>
                          </label>
                          {l.missing ? (
                            <Pill tone="warning" icon={CircleAlert}>Em falta</Pill>
                          ) : (
                            !l.picked && (
                              <DeskButton variant="ghost" className="h-8 px-2.5 text-[13px] text-text-danger" onClick={() => setMissing(l.id)}>
                                Em falta
                              </DeskButton>
                            )
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
              <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                {done < cur.lines.length && <span className="text-[13px] text-text-secondary">Marque todos os itens para concluir.</span>}
                <DeskButton disabled={done < cur.lines.length} onClick={finish} icon={Check}>
                  Concluir separação
                </DeskButton>
              </div>
            </Card>
          )}
        </div>
      )}
      <MissingModal order={cur} lineId={missing} onClose={() => setMissing(null)} />
    </div>
  );
}

function MissingModal({ order, lineId, onClose }: { order?: AdminOrder; lineId: string | null; onClose: () => void }) {
  const { dispatch } = useAdmin();
  const toast = useToast();
  const p = lineId ? productById(lineId) : null;
  const line = order?.lines.find((l) => l.id === lineId);
  const options = p ? products.filter((x) => x.category === p.category && x.id !== p.id) : [];
  const [found, setFound] = useState(0);
  const [sub, setSub] = useState("");
  const [msg, setMsg] = useState("");
  useEffect(() => {
    if (!p) return;
    setFound(0);
    setSub("");
    setMsg(`Oi! O ${p.name.toLowerCase()} acabou. Podemos trocar por um parecido? Você aceita ou recusa no app.`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineId]);
  if (!order || !line || !p) return <Modal open={false} onClose={onClose} title=""><span /></Modal>;
  return (
    <Modal
      open
      onClose={onClose}
      title={`Item em falta: ${p.name}`}
      subtitle={`Pedido ${order.id} · pediram ${line.qty}`}
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Voltar</DeskButton>
          <DeskButton
            onClick={() => {
              const lines = order.lines.map((l) => (l.id === line.id ? (found > 0 ? { ...l, qty: found, picked: true } : { ...l, missing: true }) : l));
              dispatch({
                type: "order",
                id: order.id,
                patch: { lines, status: "preparando", substitute: sub && found < line.qty ? { for: line.id, name: sub, found, message: msg } : undefined },
                event: found > 0 ? `${p.name}: só ${found} de ${line.qty}${sub ? `, troca sugerida (${sub})` : ""}` : `${p.name} em falta${sub ? `, troca sugerida (${sub})` : ""}`,
              });
              toast({ message: sub ? "Troca enviada para o cliente responder no app." : "Item marcado em falta. O valor sai do total.", duration: 2800 });
              onClose();
            }}
          >
            {sub.trim() ? "Enviar troca ao cliente" : "Marcar em falta"}
          </DeskButton>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <DeskField label="Quantidade encontrada" hint={`De ${line.qty} pedidos. Zero se não achou nenhum.`}>
          {(id, d) => <input id={id} aria-describedby={d} type="number" min={0} max={line.qty - 1} value={found} onChange={(e) => setFound(Math.max(0, Math.min(line.qty - 1, Number(e.target.value))))} className={cn(inputClass, "max-w-[120px]")} />}
        </DeskField>
        <DeskField label="Substituto sugerido (opcional)" hint="Escreva ou escolha um parecido. O cliente aceita ou recusa no app. Sem troca, o item sai do pedido.">
          {(id, d) => (
            <>
              <input id={id} aria-describedby={d} list="substitutos" value={sub} onChange={(e) => setSub(e.target.value)} placeholder="Sem troca: só retirar o item" className={inputClass} />
              <datalist id="substitutos">
                {options.map((x) => <option key={x.id} value={`${x.name} ${x.unit}`} />)}
              </datalist>
            </>
          )}
        </DeskField>
        {sub.trim() && (
          <DeskField label="Mensagem ao cliente">
            {(id) => <textarea id={id} value={msg} onChange={(e) => setMsg(e.target.value)} className={textareaClass} />}
          </DeskField>
        )}
      </div>
    </Modal>
  );
}

/* ====================== 4. Despacho ====================== */
export function DispatchPage() {
  const { state, dispatch, set, log } = useAdmin();
  const toast = useToast();
  const [assign, setAssign] = useState<string | null>(null);
  const [decide, setDecide] = useState<string | null>(null);
  const queue = [...state.couriers].filter((c) => c.state !== "pendente").sort((a, b) => ({ livre: 0, pausa: 1, rota: 2, pendente: 3 })[a.state] - ({ livre: 0, pausa: 1, rota: 2, pendente: 3 })[b.state] || (a.since ?? "").localeCompare(b.since ?? ""));
  const ready = state.orders.filter((o) => o.packed && o.status === "preparando" && o.mode === "entrega" && !state.routes.some((r) => r.orders.includes(o.id)));
  const r218 = state.orders.filter((o) => o.route === "R-218");
  const stopsT = [0.3, 0.58, 0.8, 1];
  const order218 = ["4833", "4829", "4836", "4838"];
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Despacho" description="Quem está na rua, o que falta sair e o que precisa de decisão agora." />
      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card title={<span className="flex items-center gap-2"><Radio className="size-4 text-brand-red" aria-hidden />Mapa ao vivo</span>} action={<span className="text-[13px] text-text-secondary">Rafael · rota R-218</span>}>
          <RouteMap
            label="Mapa ao vivo: Rafael Souza na rota R-218, indo para a parada 2."
            progress={0.3}
            live
            liveTo={0.55}
            liveSeconds={40}
            riderSize={56}
            stops={order218.map((id, i) => ({ t: stopsT[i], n: i + 1, state: r218.find((o) => o.id === id)?.status === "entregue" ? "feita" : i === 1 ? "proxima" : "falta" }))}
          />
          <p className="mt-2 text-[13px] text-text-secondary">Na loja agora: {state.couriers.filter((c) => c.state === "livre").map((c) => c.name.split(" ")[0]).join(" e ") || "ninguém livre"}.</p>
        </Card>
        <Card title="Ocorrências para decidir" action={<Pill tone={state.incidents.length ? "danger" : "success"}>{state.incidents.length || "Nenhuma"}</Pill>}>
          {state.incidents.length ? (
            <ul className="flex flex-col gap-2">
              {state.incidents.map((i) => (
                <li key={i.id} className="rounded-md bg-status-danger-tint p-3">
                  <p className="flex items-center justify-between gap-2 text-[14px] font-extrabold">
                    <span>{i.kind} · pedido {i.order}</span>
                    <span className="text-[12px] font-bold tabular-nums">{i.at}</span>
                  </p>
                  <p className="mt-0.5 text-[14px]">{i.detail}</p>
                  <p className="text-[12px] text-text-secondary">Avisado por {i.courier}</p>
                  <DeskButton className="mt-2 h-8 text-[13px]" onClick={() => setDecide(i.id)}>Decidir</DeskButton>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-[14px] text-text-secondary">Nada esperando decisão.</p>
          )}
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <Card title="Rotas abertas" action={<span className="text-[13px] text-text-secondary">{state.routes.length} sem entregador</span>}>
          {state.routes.length ? (
            <div className="grid gap-3 md:grid-cols-2">
              <AnimatePresence initial={false}>
                {state.routes.map((r) => (
                  <motion.article key={r.id} layout exit={{ opacity: 0, scale: 0.95 }} className="rounded-md p-4 ring-1 ring-inset ring-border-divider">
                    <p className="flex items-center justify-between">
                      <span className="text-[16px] font-extrabold">Rota {r.id}</span>
                      <span className="font-display-italic text-[20px] font-black text-brand-wine">{money(r.earnings)}</span>
                    </p>
                    <p className="text-[14px]">{r.orders.length} {r.orders.length === 1 ? "parada" : "paradas"} · {r.km.toLocaleString("pt-BR")} km · {r.minutes} min</p>
                    <p className="text-[13px] text-text-secondary">{r.districts} · 1º prazo {r.firstDeadline}</p>
                    <p className="mt-1 text-[13px]">Pedidos {r.orders.join(", ")}</p>
                    <DeskButton className="mt-3 w-full" onClick={() => setAssign(r.id)}>Atribuir entregador</DeskButton>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <p className="py-6 text-center text-[14px] text-text-secondary">Todas as rotas têm entregador.</p>
          )}
          {ready.length > 0 && (
            <p className="mt-3 text-[13px] text-text-secondary">Separados e sem rota: {ready.map((o) => o.id).join(", ")}. O app do entregador recebe a oferta quando você monta a rota.</p>
          )}
        </Card>
        <Card title="Fila de entregadores" pad={false}>
          <ul className="divide-y divide-border-divider">
            {queue.map((c, i) => (
              <li key={c.id} className="flex items-center gap-3 px-5 py-3">
                <span className={cn("flex size-7 items-center justify-center rounded-pill text-[13px] font-black", c.state === "livre" ? "bg-brand-red text-white" : "bg-surface-sunken")}>{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[14px] font-bold">{c.name}</span>
                  <span className="block text-[12px] text-text-secondary">{c.plate}{c.since ? ` · desde ${c.since}` : ""}{c.route ? ` · ${c.route}` : ""}</span>
                </span>
                <Pill tone={c.state === "livre" ? "success" : c.state === "rota" ? "dark" : "neutral"}>{courierStateLabel[c.state]}</Pill>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <AssignModal
        routeId={assign}
        onClose={() => setAssign(null)}
        onDone={(cid, note) => {
          const r = state.routes.find((x) => x.id === assign)!;
          const c = state.couriers.find((x) => x.id === cid)!;
          set({ routes: state.routes.filter((x) => x.id !== r.id), couriers: state.couriers.map((x) => (x.id === cid ? { ...x, state: "rota", route: r.id, since: undefined } : x)) });
          log(`Atribuiu a rota ${r.id} a ${c.name}${note ? `. Combinado: ${note}` : ""}`, `Rota ${r.id}`);
          toast({ message: `Rota ${r.id} enviada para ${c.name.split(" ")[0]}. Ele vê a oferta no app.`, duration: 3000 });
          setAssign(null);
        }}
      />
      <DecisionModal
        id={decide}
        onClose={() => setDecide(null)}
        onDone={(choice, note) => {
          const i = state.incidents.find((x) => x.id === decide)!;
          set({ incidents: state.incidents.filter((x) => x.id !== i.id) });
          const text = `Ocorrência ${i.kind.toLowerCase()}: ${choice.toLowerCase()}${note ? `. Combinado: ${note}` : ""}`;
          dispatch({ type: "order", id: i.order, patch: choice.startsWith("Cancelar") ? { status: "cancelado", cancelReason: "Cliente ausente na entrega" } : {}, event: text });
          toast({ message: `Decisão registrada no pedido ${i.order}.`, duration: 2400 });
          setDecide(null);
        }}
      />
    </div>
  );
}

function AssignModal({ routeId, onClose, onDone }: { routeId: string | null; onClose: () => void; onDone: (courier: string, note: string) => void }) {
  const { state } = useAdmin();
  const free = state.couriers.filter((c) => c.state === "livre");
  const [pick, setPick] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => {
    setPick(free[0]?.id ?? "");
    setNote("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeId]);
  return (
    <Modal
      open={!!routeId}
      onClose={onClose}
      size="sm"
      title={`Atribuir a rota ${routeId ?? ""}`}
      subtitle="Quem está livre há mais tempo aparece primeiro."
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Voltar</DeskButton>
          <DeskButton disabled={!pick} onClick={() => onDone(pick, note.trim())} icon={ArrowRight}>Atribuir</DeskButton>
        </>
      }
    >
      {free.length ? (
        <fieldset>
          <legend className="text-[14px] font-bold">Entregador</legend>
          <div className="mt-2 flex flex-col gap-2">
            {free.map((c) => (
              <label key={c.id} className={cn("flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 ring-inset", pick === c.id ? "ring-2 ring-brand-wine" : "ring-1 ring-border-field")}>
                <input type="radio" name="entregador" value={c.id} checked={pick === c.id} onChange={() => setPick(c.id)} className="size-4 accent-[#8E131F]" />
                <span className="flex-1">
                  <span className="block font-bold">{c.name}</span>
                  <span className="block text-[13px] text-text-secondary">Livre desde {c.since} · nota {c.rating.toLocaleString("pt-BR")}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <p className="rounded-sm bg-status-warning-tint p-3 text-[14px]">Ninguém livre agora. A rota fica aberta e entra na fila.</p>
      )}
      <DeskField label="Registrar o combinado (opcional)" className="mt-4" hint="Ex.: combinado por telefone, sai às 12:20.">
        {(id, d) => <textarea id={id} aria-describedby={d} value={note} onChange={(e) => setNote(e.target.value)} className={textareaClass} />}
      </DeskField>
    </Modal>
  );
}

function DecisionModal({ id, onClose, onDone }: { id: string | null; onClose: () => void; onDone: (choice: string, note: string) => void }) {
  const { state } = useAdmin();
  const i = state.incidents.find((x) => x.id === id);
  const [choice, setChoice] = useState("");
  const [note, setNote] = useState("");
  useEffect(() => {
    setChoice("");
    setNote("");
  }, [id]);
  return (
    <Modal
      open={!!i}
      onClose={onClose}
      size="sm"
      title={i ? `${i.kind} · pedido ${i.order}` : ""}
      subtitle={i?.detail}
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Voltar</DeskButton>
          <DeskButton disabled={!choice} onClick={() => onDone(choice, note.trim())}>Registrar decisão</DeskButton>
        </>
      }
    >
      <fieldset>
        <legend className="text-[14px] font-bold">O que fazer</legend>
        <div className="mt-2 flex flex-col gap-2">
          {i?.options.map((o) => (
            <label key={o} className={cn("flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 ring-inset", choice === o ? "ring-2 ring-brand-wine" : "ring-1 ring-border-field")}>
              <input type="radio" name="decisao" checked={choice === o} onChange={() => setChoice(o)} className="size-4 accent-[#8E131F]" />
              <span className="font-bold">{o}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <DeskField label="Registrar o combinado" className="mt-4" hint="Fica no histórico do pedido e na auditoria.">
        {(fid, d) => <textarea id={fid} aria-describedby={d} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: falei com a Teresa, ela recebe amanhã de manhã" className={textareaClass} />}
      </DeskField>
    </Modal>
  );
}

export { X as CloseIcon };
