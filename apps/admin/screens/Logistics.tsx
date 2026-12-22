"use client";
import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Download, FileText, Plus, Search, Star, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BarList, Card, ChartFrame, ColumnChart, DeskButton, DeskField, Heatmap, MiniTable, Modal, PageHeader, Pill, Select, StatTile, Table, Tabs, cn, inputClass, textareaClass, useToast } from "@ds/components";
import { FREE_SHIPPING, bestSellers, courierPerf, courierStateLabel, losses, ordersDays, peakHours, pickerPerf, productById, ratings, revenueDays, staff, tariffs, alerts7d, type Fine, type Slot } from "../data";
import { useAdmin } from "../store";
import { Empty, money, num } from "./ui";

const fineStatus: Record<Fine["status"], { label: string; tone: "warning" | "brand" | "success" | "neutral" }> = {
  aberta: { label: "Aberta", tone: "warning" },
  analise: { label: "Contestada", tone: "brand" },
  aceita: { label: "Contestação aceita", tone: "success" },
  mantida: { label: "Mantida", tone: "neutral" },
};

/* ====================== 13. Entregadores ====================== */
type CTab = "lista" | "multas" | "avaliacoes" | "tarifas";

export function CouriersPage() {
  const { state } = useAdmin();
  const [tab, setTab] = useState<CTab>("lista");
  const [ficha, setFicha] = useState<string | null>(null);
  const [newFine, setNewFine] = useState(false);
  const [review, setReview] = useState<string | null>(null);
  const pend = state.couriers.filter((c) => c.state === "pendente").length;
  const contested = state.fines.filter((f) => f.status === "analise").length;
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Entregadores" description="Cadastro, multas, avaliações dos clientes e quanto cada rota paga." />
      <Tabs<CTab>
        label="Seções de entregadores"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "lista", label: "Entregadores", count: pend || undefined },
          { id: "multas", label: "Multas", count: contested || undefined },
          { id: "avaliacoes", label: "Avaliações" },
          { id: "tarifas", label: "Tarifas e metas" },
        ]}
      />
      <motion.div key={tab} role="tabpanel" aria-label={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {tab === "lista" && (
          <Card pad={false}>
            <Table caption="Entregadores" head={["Entregador", "Placa", "Agora", { label: "Nota", align: "right" }, { label: "Entregas", align: "right" }, { label: "A receber", align: "right" }, { label: "", align: "right" }]}>
              {state.couriers.map((c) => (
                <tr key={c.id} className="hover:bg-surface-sunken">
                  <td className="font-bold">{c.name}</td>
                  <td className="font-mono text-[13px]">{c.plate}</td>
                  <td><Pill tone={c.state === "pendente" ? "warning" : c.state === "livre" ? "success" : c.state === "rota" ? "dark" : "neutral"}>{courierStateLabel[c.state]}{c.route ? ` · ${c.route}` : ""}</Pill></td>
                  <td className="text-right tabular-nums">{c.rating ? <span className="inline-flex items-center gap-1"><Star className="size-3.5 fill-brand-yellow text-brand-yellow" aria-hidden />{c.rating.toLocaleString("pt-BR")}</span> : "·"}</td>
                  <td className="text-right tabular-nums">{num(c.deliveries)}</td>
                  <td className="text-right tabular-nums">{money(c.balance)}</td>
                  <td className="text-right">
                    <DeskButton variant={c.state === "pendente" ? "primary" : "ghost"} className="h-8 px-3 text-[13px]" onClick={() => setFicha(c.id)}>{c.state === "pendente" ? "Analisar cadastro" : "Ver ficha"}</DeskButton>
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
        )}
        {tab === "multas" && (
          <Card title="Multas" action={<DeskButton variant="secondary" icon={Plus} className="h-8 px-3 text-[13px]" onClick={() => setNewFine(true)}>Lançar multa</DeskButton>} pad={false}>
            <Table caption="Multas" head={["Multa", "Entregador", "Motivo", "Data", { label: "Valor", align: "right" }, "Situação", { label: "", align: "right" }]}>
              {state.fines.map((f) => (
                <tr key={f.id}>
                  <td className="font-extrabold">{f.id}</td>
                  <td>{f.courier}</td>
                  <td className="max-w-[280px]">{f.reason}</td>
                  <td className="tabular-nums">{f.date}</td>
                  <td className="text-right font-bold tabular-nums">{money(f.value)}</td>
                  <td><Pill tone={fineStatus[f.status].tone}>{fineStatus[f.status].label}</Pill></td>
                  <td className="text-right">{f.status === "analise" ? <DeskButton className="h-8 px-3 text-[13px]" onClick={() => setReview(f.id)}>Analisar</DeskButton> : <span className="text-[13px] text-text-secondary">·</span>}</td>
                </tr>
              ))}
            </Table>
          </Card>
        )}
        {tab === "avaliacoes" && (
          <div className="grid gap-3 md:grid-cols-3">
            {ratings.map((r) => (
              <Card key={r.order}>
                <p className="flex items-center gap-0.5" aria-label={`${r.stars} de 5 estrelas`}>
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} className={cn("size-5", s <= r.stars ? "fill-brand-yellow text-brand-yellow" : "text-border-field")} aria-hidden />)}
                </p>
                <p className="mt-2 text-[15px]">{r.comment ? `“${r.comment}”` : <span className="text-text-secondary">Sem comentário.</span>}</p>
                <p className="mt-2 text-[13px] text-text-secondary">{r.courier} · pedido {r.order}</p>
              </Card>
            ))}
          </div>
        )}
        {tab === "tarifas" && <TariffsPanel />}
      </motion.div>
      <CourierModal id={ficha} onClose={() => setFicha(null)} />
      <FineModal open={newFine} onClose={() => setNewFine(false)} />
      <ReviewModal id={review} onClose={() => setReview(null)} />
    </div>
  );
}

function CourierModal({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const c = state.couriers.find((x) => x.id === id);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  useEffect(() => setChecks({}), [id]);
  const docs = ["CNH com EAR válida", "Documento da moto (CRLV)", "Foto do rosto confere com a CNH", "Dados bancários no nome do entregador"];
  const pend = c?.state === "pendente";
  const all = docs.every((d) => checks[d]);
  return (
    <Modal
      open={!!c}
      onClose={onClose}
      title={c?.name ?? ""}
      subtitle={c && `Placa ${c.plate} · ${courierStateLabel[c.state]}`}
      footer={
        pend ? (
          <>
            <DeskButton variant="danger" className="mr-auto" onClick={() => { log("Recusou o cadastro", `Entregador ${c!.name}`); toast({ message: "Cadastro recusado. O entregador vê o motivo no app.", duration: 2600 }); onClose(); }}>Recusar</DeskButton>
            <DeskButton variant="secondary" onClick={onClose}>Depois</DeskButton>
            <DeskButton
              disabled={!all}
              icon={CheckCircle2}
              onClick={() => {
                set({ couriers: state.couriers.map((x) => (x.id === c!.id ? { ...x, state: "pausa", since: "12:10" } : x)) });
                log("Aprovou o cadastro", `Entregador ${c!.name}`);
                toast({ message: `${c!.name.split(" ")[0]} aprovado. Ele já pode ficar disponível no app.`, duration: 2800 });
                onClose();
              }}
            >
              Aprovar cadastro
            </DeskButton>
          </>
        ) : (
          <DeskButton variant="secondary" onClick={onClose}>Fechar</DeskButton>
        )
      }
    >
      {c && (pend ? (
        <fieldset>
          <legend className="text-[14px] font-bold">Confira os documentos enviados pelo app</legend>
          <div className="mt-2 flex flex-col gap-2">
            {docs.map((d) => (
              <label key={d} className={cn("flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2.5 ring-1 ring-inset", checks[d] ? "bg-status-success-tint ring-transparent" : "ring-border-field")}>
                <input type="checkbox" checked={!!checks[d]} onChange={(e) => setChecks({ ...checks, [d]: e.target.checked })} className="size-4 accent-[#1E7A46]" />
                <FileText className="size-4 text-text-secondary" aria-hidden />
                <span className="flex-1 text-[14px] font-bold">{d}</span>
              </label>
            ))}
          </div>
          {!all && <p className="mt-2 text-[13px] text-text-secondary">Marque os quatro itens para aprovar.</p>}
        </fieldset>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {[["Nota", c.rating.toLocaleString("pt-BR")], ["Entregas", num(c.deliveries)], ["A receber", money(c.balance)]].map(([l, v]) => (
            <div key={l} className="rounded-md bg-surface-sunken p-3"><p className="text-[12px] font-bold text-text-secondary">{l}</p><p className="font-display-italic text-[22px] font-black">{v}</p></div>
          ))}
          <p className="col-span-3 mt-2 text-[14px]">Multas: {state.fines.filter((f) => f.courier === c.name).map((f) => `${f.id} (${fineStatus[f.status].label.toLowerCase()})`).join(", ") || "nenhuma"}.</p>
        </div>
      ))}
    </Modal>
  );
}

function FineModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const [f, setF] = useState({ courier: "", reason: "", ref: "", value: "" });
  const [tried, setTried] = useState(false);
  useEffect(() => { setF({ courier: "", reason: "", ref: "", value: "" }); setTried(false); }, [open]);
  const value = Number(f.value.replace(",", "."));
  const err = { courier: !f.courier ? "Escolha o entregador." : undefined, reason: !f.reason ? "Escolha o motivo." : undefined, value: !(value > 0) ? "Informe o valor." : undefined };
  const bad = (k: keyof typeof err) => (tried ? err[k] : undefined);
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title="Lançar multa"
      subtitle="O entregador vê a multa no app e pode contestar."
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Cancelar</DeskButton>
          <DeskButton
            onClick={() => {
              setTried(true);
              if (Object.values(err).some(Boolean)) return;
              const id = `M-${32 + state.fines.length - 3}`;
              set({ fines: [{ id, courier: f.courier, reason: `${f.reason}${f.ref ? ` · ${f.ref}` : ""}`, value, date: "02/12", status: "aberta" }, ...state.fines] });
              log(`Lançou multa de ${money(value)}`, `Multa ${id} · ${f.courier}`);
              toast({ message: `Multa ${id} lançada.`, duration: 2400 });
              onClose();
            }}
          >
            Lançar
          </DeskButton>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <DeskField label="Entregador" error={bad("courier")}>{(i, d) => <Select id={i} aria-describedby={d} aria-invalid={!!bad("courier")} value={f.courier} onChange={(e) => setF({ ...f, courier: e.target.value })}><option value="">Escolha</option>{state.couriers.filter((c) => c.state !== "pendente").map((c) => <option key={c.id}>{c.name}</option>)}</Select>}</DeskField>
        <DeskField label="Motivo" error={bad("reason")}>{(i, d) => <Select id={i} aria-describedby={d} aria-invalid={!!bad("reason")} value={f.reason} onChange={(e) => setF({ ...f, reason: e.target.value })}><option value="">Escolha</option>{["Atraso acima de 30 minutos", "Entrega sem código", "Rota devolvida depois do aceite", "Outro motivo"].map((r) => <option key={r}>{r}</option>)}</Select>}</DeskField>
        <div className="grid grid-cols-2 gap-3">
          <DeskField label="Pedido ou rota">{(i) => <input id={i} value={f.ref} onChange={(e) => setF({ ...f, ref: e.target.value })} placeholder="Ex.: Pedido 4836" className={inputClass} />}</DeskField>
          <DeskField label="Valor (R$)" error={bad("value")}>{(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("value")} inputMode="decimal" value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })} className={inputClass} />}</DeskField>
        </div>
      </div>
    </Modal>
  );
}

function ReviewModal({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const f = state.fines.find((x) => x.id === id);
  const [reply, setReply] = useState("");
  const [tried, setTried] = useState(false);
  useEffect(() => { setReply(""); setTried(false); }, [id]);
  const decide = (status: "aceita" | "mantida") => {
    setTried(true);
    if (reply.trim().length < 10 || !f) return;
    set({ fines: state.fines.map((x) => (x.id === f.id ? { ...x, status } : x)) });
    log(status === "aceita" ? "Aceitou a contestação" : "Manteve a multa", `Multa ${f.id} · ${f.courier}`);
    toast({ message: status === "aceita" ? "Multa cancelada. O entregador recebe a resposta no app." : "Multa mantida. O entregador recebe a resposta no app.", duration: 2800 });
    onClose();
  };
  return (
    <Modal open={!!f} onClose={onClose} title={f ? `Contestação da multa ${f.id}` : ""} subtitle={f && `${f.courier} · ${money(f.value)} · ${f.reason}`} footer={<><DeskButton variant="secondary" className="mr-auto" onClick={onClose}>Voltar</DeskButton><DeskButton variant="secondary" onClick={() => decide("mantida")}>Manter multa</DeskButton><DeskButton onClick={() => decide("aceita")}>Aceitar e cancelar multa</DeskButton></>}>
      {f && (
        <div className="flex flex-col gap-4">
          <blockquote className="rounded-md bg-surface-sunken p-4 text-[15px]">“{f.contest}”<footer className="mt-1 text-[13px] text-text-secondary">{f.courier}, pelo app</footer></blockquote>
          <DeskField label="Resposta ao entregador" error={tried && reply.trim().length < 10 ? "Escreva pelo menos 10 letras." : undefined}>
            {(i, d) => <textarea id={i} aria-describedby={d} aria-invalid={tried && reply.trim().length < 10} value={reply} onChange={(e) => setReply(e.target.value)} className={textareaClass} />}
          </DeskField>
        </div>
      )}
    </Modal>
  );
}

function TariffsPanel() {
  const { log } = useAdmin();
  const toast = useToast();
  const [t, setT] = useState(tariffs);
  const [goals, setGoals] = useState([{ name: "60 entregas na semana", bonus: 40 }, { name: "Nota 4,8 ou mais no mês", bonus: 25 }]);
  const [gName, setGName] = useState("");
  const [gBonus, setGBonus] = useState("");
  const ex = { stops: 4, km: 6.4 };
  const total = ex.stops * t.perStop + ex.km * t.perKm;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Tarifas por rota">
        <div className="grid grid-cols-3 gap-3">
          <DeskField label="Por parada (R$)">{(i) => <input id={i} type="number" step={0.5} min={0} value={t.perStop} onChange={(e) => setT({ ...t, perStop: Number(e.target.value) })} className={inputClass} />}</DeskField>
          <DeskField label="Por km (R$)">{(i) => <input id={i} type="number" step={0.1} min={0} value={t.perKm} onChange={(e) => setT({ ...t, perKm: Number(e.target.value) })} className={inputClass} />}</DeskField>
          <DeskField label="Extra com chuva (R$)">{(i) => <input id={i} type="number" step={0.5} min={0} value={t.rainBonus} onChange={(e) => setT({ ...t, rainBonus: Number(e.target.value) })} className={inputClass} />}</DeskField>
        </div>
        <p className="mt-4 rounded-sm bg-surface-sunken px-3 py-2.5 text-[14px]">Exemplo: rota com {ex.stops} paradas e {ex.km.toLocaleString("pt-BR")} km paga <strong>{money(total)}</strong>{t.rainBonus ? `, ou ${money(total + t.rainBonus)} com chuva` : ""}.</p>
        <p className="mt-2 text-[13px] text-text-secondary">Os valores são exemplos. A forma de cálculo é um ponto para a loja validar.</p>
        <div className="mt-4 flex justify-end"><DeskButton onClick={() => { log(`Mudou as tarifas: ${money(t.perStop)} por parada, ${money(t.perKm)} por km`, "Tarifas"); toast({ message: "Tarifas salvas. Valem para as próximas rotas.", duration: 2400 }); }}>Salvar tarifas</DeskButton></div>
      </Card>
      <Card title="Metas com bônus">
        <ul className="divide-y divide-border-divider">
          {goals.map((g, i) => (
            <li key={i} className="flex items-center gap-3 py-2.5">
              <TrendingUp className="size-4 text-brand-wine" aria-hidden />
              <span className="flex-1 text-[14px] font-bold">{g.name}</span>
              <span className="font-bold tabular-nums">{money(g.bonus)}</span>
              <DeskButton variant="ghost" className="h-8 px-2.5 text-[13px]" onClick={() => setGoals(goals.filter((_, j) => j !== i))}>Tirar</DeskButton>
            </li>
          ))}
        </ul>
        <form className="mt-3 grid grid-cols-[1fr_110px_auto] items-end gap-2" onSubmit={(e) => { e.preventDefault(); const b = Number(gBonus.replace(",", ".")); if (!gName.trim() || !(b > 0)) return toast({ message: "Preencha a meta e o bônus.", duration: 2000 }); setGoals([...goals, { name: gName.trim(), bonus: b }]); log("Criou a meta", gName.trim()); setGName(""); setGBonus(""); }}>
          <DeskField label="Nova meta">{(i) => <input id={i} value={gName} onChange={(e) => setGName(e.target.value)} placeholder="Ex.: 20 entregas no sábado" className={inputClass} />}</DeskField>
          <DeskField label="Bônus (R$)">{(i) => <input id={i} inputMode="decimal" value={gBonus} onChange={(e) => setGBonus(e.target.value)} className={inputClass} />}</DeskField>
          <DeskButton type="submit" variant="secondary" icon={Plus}>Criar</DeskButton>
        </form>
      </Card>
    </div>
  );
}

/* ====================== 14. Entregas ====================== */
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

export function DeliveryPage() {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const [free, setFree] = useState(String(FREE_SHIPPING));
  const [slot, setSlot] = useState<string | "nova" | null>(null);
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Entregas" description="Modalidades, taxas, frete grátis e as janelas que o cliente pode escolher." />
      <div className="grid gap-3 md:grid-cols-3">
        {state.modes.map((m) => (
          <Card key={m.id} className={cn(!m.active && "opacity-70")}>
            <div className="flex items-start justify-between gap-2">
              <div><h2 className="text-[17px] font-extrabold">{m.name}</h2><p className="text-[13px] text-text-secondary">{m.detail}</p></div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" role="switch" aria-label={`${m.name} ativa`} checked={m.active} onChange={() => { set({ modes: state.modes.map((x) => (x.id === m.id ? { ...x, active: !x.active } : x)) }); log(`${m.active ? "Desligou" : "Ligou"} a modalidade`, m.name); }} className="peer sr-only" />
                <span className="h-6 w-11 rounded-pill bg-border-field transition-colors peer-checked:bg-status-success peer-focus-visible:ring-2 peer-focus-visible:ring-brand-wine" />
                <span className="absolute left-0.5 size-5 rounded-pill bg-white shadow-1 transition-transform peer-checked:translate-x-5" />
              </label>
            </div>
            <DeskField label="Taxa (R$)" className="mt-3">
              {(i) => (
                <input
                  id={i}
                  inputMode="decimal"
                  disabled={m.id === "retirada"}
                  defaultValue={m.fee.toFixed(2).replace(".", ",")}
                  onBlur={(e) => {
                    const v = Number(e.target.value.replace(/[^\d,]/g, "").replace(",", "."));
                    if (!(v >= 0) || v === m.fee) return (e.target.value = m.fee.toFixed(2).replace(".", ","));
                    e.target.value = v.toFixed(2).replace(".", ",");
                    set({ modes: state.modes.map((x) => (x.id === m.id ? { ...x, fee: v } : x)) });
                    log(`Mudou a taxa de ${money(m.fee)} para ${money(v)}`, m.name);
                    toast({ message: `Taxa de ${m.name.toLowerCase()} agora é ${money(v)}.`, duration: 2200 });
                  }}
                  className={inputClass}
                />
              )}
            </DeskField>
          </Card>
        ))}
      </div>
      <Card title="Frete grátis">
        <form className="flex flex-wrap items-end gap-3" onSubmit={(e) => { e.preventDefault(); log(`Mudou o frete grátis para pedidos acima de ${money(Number(free))}`, "Entregas"); toast({ message: "Valor salvo. O app e o site já mostram a barra nova.", duration: 2400 }); }}>
          <DeskField label="Pedidos a partir de (R$)">{(i) => <input id={i} type="number" min={0} value={free} onChange={(e) => setFree(e.target.value)} className={cn(inputClass, "w-[160px]")} />}</DeskField>
          <DeskButton type="submit" variant="secondary">Salvar</DeskButton>
          <p className="text-[14px] text-text-secondary">Hoje, {Math.round((state.orders.filter((o) => o.fee === 0 && o.mode === "entrega").length / state.orders.filter((o) => o.mode === "entrega").length) * 100)}% das entregas saíram sem taxa.</p>
        </form>
      </Card>
      <Card title="Janelas de entrega agendada" action={<DeskButton variant="secondary" icon={Plus} className="h-8 px-3 text-[13px]" onClick={() => setSlot("nova")}>Nova janela</DeskButton>} pad={false}>
        <Table caption="Janelas de entrega" head={["Dia", "Horário", "Ocupação", { label: "Vagas", align: "right" }, "Situação", { label: "", align: "right" }]}>
          {state.slots.map((s) => {
            const full = s.booked >= s.cap;
            return (
              <tr key={s.id}>
                <td className="font-bold">{s.day}</td>
                <td className="tabular-nums">{s.start} às {s.end}</td>
                <td className="w-[200px]">
                  <span className="block h-2 overflow-hidden rounded-pill bg-surface-sunken" aria-hidden>
                    <motion.span className={cn("block h-full rounded-pill", full ? "bg-status-danger" : "bg-brand-wine")} initial={{ width: 0 }} animate={{ width: `${(s.booked / s.cap) * 100}%` }} transition={{ duration: 0.5 }} />
                  </span>
                </td>
                <td className="text-right tabular-nums">{s.booked} de {s.cap}</td>
                <td>{full ? <Pill tone="danger">Lotada</Pill> : <Pill tone="success">Aberta</Pill>}</td>
                <td className="text-right"><DeskButton variant="ghost" className="h-8 px-2.5 text-[13px]" onClick={() => setSlot(s.id)}>Editar</DeskButton></td>
              </tr>
            );
          })}
        </Table>
      </Card>
      <SlotModal id={slot} onClose={() => setSlot(null)} />
    </div>
  );
}

function SlotModal({ id, onClose }: { id: string | "nova" | null; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const s = state.slots.find((x) => x.id === id);
  const [f, setF] = useState({ day: "Amanhã", start: "12:00", end: "14:00", cap: 12 });
  const [tried, setTried] = useState(false);
  useEffect(() => { setTried(false); setF(s ? { day: s.day, start: s.start, end: s.end, cap: s.cap } : { day: "Amanhã", start: "12:00", end: "14:00", cap: 12 }); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [id]);
  const clash = state.slots.find((x) => x.id !== s?.id && x.day === f.day && toMin(f.start) < toMin(x.end) && toMin(x.start) < toMin(f.end));
  const err = {
    time: toMin(f.end) <= toMin(f.start) ? "O fim precisa ser depois do início." : clash ? `Encosta na janela de ${clash.start} às ${clash.end}.` : undefined,
    cap: s && f.cap < s.booked ? `Já tem ${s.booked} agendados. A capacidade não pode ser menor.` : f.cap < 1 ? "Pelo menos 1 vaga." : undefined,
  };
  return (
    <Modal
      open={!!id}
      onClose={onClose}
      size="sm"
      title={s ? "Editar janela" : "Nova janela"}
      footer={
        <>
          {s && s.booked === 0 && <DeskButton variant="danger" className="mr-auto" onClick={() => { set({ slots: state.slots.filter((x) => x.id !== s.id) }); log("Removeu a janela", `${s.day} ${s.start} às ${s.end}`); onClose(); }}>Remover</DeskButton>}
          <DeskButton variant="secondary" onClick={onClose}>Cancelar</DeskButton>
          <DeskButton
            onClick={() => {
              setTried(true);
              if (err.time || err.cap) return;
              const next: Slot = { id: s?.id ?? `w${Date.now()}`, ...f, booked: s?.booked ?? 0 };
              set({ slots: (s ? state.slots.map((x) => (x.id === s.id ? next : x)) : [...state.slots, next]).sort((a, b) => (a.day === b.day ? toMin(a.start) - toMin(b.start) : a.day === "Hoje" ? -1 : 1)) });
              log(s ? "Editou a janela" : "Criou a janela", `${f.day} ${f.start} às ${f.end}`);
              toast({ message: "Janela salva.", duration: 2000 });
              onClose();
            }}
          >
            Salvar
          </DeskButton>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-4">
        <DeskField label="Dia" className="col-span-2">{(i) => <Select id={i} value={f.day} onChange={(e) => setF({ ...f, day: e.target.value })}>{["Hoje", "Amanhã"].map((d) => <option key={d}>{d}</option>)}</Select>}</DeskField>
        <DeskField label="Início" error={tried ? err.time : undefined}>{(i, d) => <input id={i} aria-describedby={d} aria-invalid={tried && !!err.time} type="time" step={1800} value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} className={inputClass} />}</DeskField>
        <DeskField label="Fim">{(i) => <input id={i} type="time" step={1800} value={f.end} onChange={(e) => setF({ ...f, end: e.target.value })} className={inputClass} />}</DeskField>
        <DeskField label="Capacidade (pedidos)" error={tried ? err.cap : undefined} className="col-span-2">{(i, d) => <input id={i} aria-describedby={d} aria-invalid={tried && !!err.cap} type="number" min={1} value={f.cap} onChange={(e) => setF({ ...f, cap: Number(e.target.value) })} className={cn(inputClass, "w-[140px]")} />}</DeskField>
      </div>
    </Modal>
  );
}

/* ====================== 15. Auditoria ====================== */
export function AuditPage() {
  const { state, set } = useAdmin();
  const router = useRouter();
  const [order, setOrder] = useState("");
  const [who, setWho] = useState("todos");
  const people = [...new Set([...Object.values(staff).map((s) => s.name), ...state.audit.map((a) => a.who)])];
  const list = state.audit.filter((a) => (!order || a.order?.includes(order.replace(/\D/g, "")) || a.target.includes(order)) && (who === "todos" || a.who === who));
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Auditoria" description="Quem fez o quê e quando. Nada aqui pode ser apagado ou editado." />
      <div className="flex flex-wrap items-end gap-3">
        <div className="relative w-full max-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
          <input value={order} onChange={(e) => setOrder(e.target.value)} aria-label="Filtrar por pedido" placeholder="Número do pedido" className={cn(inputClass, "pl-9")} />
        </div>
        <Select aria-label="Filtrar por pessoa" value={who} onChange={(e) => setWho(e.target.value)} className="w-[200px]">
          <option value="todos">Todas as pessoas</option>{people.map((p) => <option key={p}>{p}</option>)}
        </Select>
        <span className="ml-auto text-[14px] text-text-secondary">{list.length} registros</span>
      </div>
      <Card pad={false}>
        {list.length ? (
          <Table caption="Registro de auditoria" head={["Quando", "Quem", "O que fez", "Onde"]}>
            {list.map((a, i) => (
              <motion.tr key={a.id} initial={i === 0 && a.id.includes("-") ? { backgroundColor: "#FBE7A1" } : false} animate={{ backgroundColor: "rgba(0,0,0,0)" }} transition={{ duration: 1.6 }}>
                <td className="whitespace-nowrap tabular-nums">{a.at}</td>
                <td className="whitespace-nowrap font-bold">{a.who}</td>
                <td>{a.action}</td>
                <td>
                  {a.order ? (
                    <button type="button" className="font-bold underline underline-offset-4" onClick={() => { set({ search: a.order! }); router.push("/admin/pedidos"); }}>{a.target}</button>
                  ) : (
                    a.target
                  )}
                </td>
              </motion.tr>
            ))}
          </Table>
        ) : (
          <Empty title="Nenhum registro com esses filtros" action={<DeskButton variant="secondary" onClick={() => { setOrder(""); setWho("todos"); }}>Limpar filtros</DeskButton>} />
        )}
      </Card>
    </div>
  );
}

/* ====================== 16. Analytics ====================== */
type ATab = "vendas" | "produtos" | "logistica" | "pico" | "quebras";

function downloadCsv(name: string, rows: Array<Array<string | number>>) {
  const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\n");
  const url = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function AnalyticsPage() {
  const toast = useToast();
  const [range, setRange] = useState<7 | 14>(14);
  const [tab, setTab] = useState<ATab>("vendas");
  const rev = revenueDays.slice(-range);
  const ord = ordersDays.slice(-range);
  const sum = (a: { value: number }[]) => a.reduce((x, y) => x + y.value, 0);
  const k = (v: number) => (v >= 1000 ? `${(v / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil` : String(Math.round(v)));
  const prev = revenueDays.slice(-range * 2, -range);
  const exportNow = () => {
    const sets: Record<ATab, Array<Array<string | number>>> = {
      vendas: [["Dia", "Faturamento (R$)", "Pedidos"], ...rev.map((d, i) => [d.label, d.value.toFixed(2).replace(".", ","), ord[i].value])],
      produtos: [["Produto", "Unidades", "Faturamento (R$)"], ...bestSellers.map((b) => [productById(b.id).name, b.units, b.revenue.toFixed(2).replace(".", ",")])],
      logistica: [["Entregador", "% no prazo"], ...courierPerf.map((c) => [c.label, c.value]), [], ["Separador", "Minutos por pedido"], ...pickerPerf.map((c) => [c.label, String(c.value).replace(".", ",")])],
      pico: [["Dia", ...peakHours.cols], ...peakHours.rows.map((r, i) => [r, ...peakHours.values[i]])],
      quebras: [["Setor", "Perda (R$)", "Causa principal"], ...losses.map((l) => [l.label, l.value.toFixed(2).replace(".", ","), l.detail])],
    };
    downloadCsv(`aveloz-${tab}-${range}dias.csv`, sets[tab]);
    toast({ message: "Planilha baixada com os dados fictícios desta aba.", duration: 2400 });
  };
  const ranged = useMemo(() => ({ rev: sum(rev), ord: sum(ord) }), [rev, ord]);
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Analytics" description="Para entender a semana e decidir a próxima. Hoje conta só até 12:10." actions={<DeskButton variant="secondary" icon={Download} onClick={exportNow}>Exportar planilha</DeskButton>} />
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Período">
        <span className="text-[14px] font-bold text-text-secondary">Período</span>
        {([7, 14] as const).map((r) => (
          <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)} className={cn("h-9 rounded-pill px-3.5 text-[14px] font-bold ring-1 ring-inset", range === r ? "bg-brand-graphite text-white ring-brand-graphite" : "bg-surface-base ring-border-divider hover:bg-surface-sunken")}>Últimos {r} dias</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <StatTile label={`Faturamento em ${range} dias`} value={money(ranged.rev)} delta={prev.length === range ? Math.round(((ranged.rev - sum(prev)) / sum(prev)) * 1000) / 10 : undefined} deltaLabel={prev.length === range ? `vs ${range} dias antes` : undefined} />
        <StatTile label={`Pedidos em ${range} dias`} value={num(ranged.ord)} />
        <StatTile label="Ticket médio" value={money(ranged.rev / ranged.ord)} />
        <StatTile label="Perdas no mês" value={money(losses.reduce((a, l) => a + l.value, 0))} />
      </div>
      <Tabs<ATab> label="Assunto" value={tab} onChange={setTab} tabs={[{ id: "vendas", label: "Vendas" }, { id: "produtos", label: "Produtos" }, { id: "logistica", label: "Logística" }, { id: "pico", label: "Horários de pico" }, { id: "quebras", label: "Quebras" }]} />
      <motion.div key={tab} role="tabpanel" aria-label={tab} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <div className="grid gap-4">
          {tab === "vendas" && (
            <>
              <ChartFrame title="Faturamento por dia" subtitle={`Últimos ${range} dias`} table={<MiniTable head={["Dia", "Faturamento"]} rows={rev.map((d) => [d.label, money(d.value)])} />}>
                <ColumnChart key={`r${range}`} data={rev} format={money} axisFormat={(v) => `R$ ${k(v)}`} label="Faturamento por dia" highlight={rev.length - 1} />
              </ChartFrame>
              <ChartFrame title="Pedidos por dia" subtitle="Mesmo período, em outro gráfico para não misturar escalas" table={<MiniTable head={["Dia", "Pedidos"]} rows={ord.map((d) => [d.label, String(d.value)])} />}>
                <ColumnChart key={`o${range}`} data={ord} format={(v) => `${v} pedidos`} axisFormat={(v) => String(Math.round(v))} label="Pedidos por dia" highlight={ord.length - 1} height={180} />
              </ChartFrame>
            </>
          )}
          {tab === "produtos" && (
            <ChartFrame title="Mais vendidos" subtitle="Faturamento nos últimos 7 dias" table={<MiniTable head={["Produto", "Faturamento"]} rows={bestSellers.map((b) => [productById(b.id).name, money(b.revenue)])} />}>
              <BarList label="Mais vendidos por faturamento" format={(v) => `R$ ${k(v)}`} data={bestSellers.map((b) => ({ label: productById(b.id).name, value: b.revenue, detail: `${num(b.units)} unidades` }))} />
            </ChartFrame>
          )}
          {tab === "logistica" && (
            <>
              <ChartFrame title="Entregas no prazo por entregador" subtitle="Últimos 7 dias" table={<MiniTable head={["Entregador", "No prazo"]} rows={courierPerf.map((c) => [c.label, `${c.value}%`])} />}>
                <BarList label="Entregas no prazo por entregador" max={100} format={(v) => `${v}%`} data={courierPerf} />
              </ChartFrame>
              <ChartFrame title="Tempo médio de separação" subtitle="Minutos por pedido. Menos é melhor." table={<MiniTable head={["Separador", "Minutos"]} rows={pickerPerf.map((c) => [c.label, `${c.value.toLocaleString("pt-BR")} min`])} />}>
                <BarList label="Minutos por pedido na separação" format={(v) => `${v.toLocaleString("pt-BR")} min`} data={pickerPerf} />
              </ChartFrame>
            </>
          )}
          {tab === "pico" && (
            <ChartFrame title="Pedidos por dia da semana e hora" subtitle="Média das últimas 4 semanas" table={<MiniTable head={["Dia e hora", "Pedidos"]} rows={peakHours.rows.flatMap((r, i) => peakHours.cols.map((c, j) => [`${r}, ${c}`, String(peakHours.values[i][j])] as [string, string]))} />}>
              <Heatmap rows={peakHours.rows} cols={peakHours.cols} values={peakHours.values} format={(v) => `${v} pedidos`} label="Pedidos por dia da semana e hora" />
            </ChartFrame>
          )}
          {tab === "quebras" && (
            <ChartFrame title="Perdas por setor" subtitle="Novembro" table={<MiniTable head={["Setor", "Perda"]} rows={losses.map((l) => [l.label, money(l.value)])} />}>
              <BarList label="Perdas por setor" format={money} data={losses} />
            </ChartFrame>
          )}
        </div>
        <Card title="Alertas dos últimos 7 dias">
          <ul className="flex flex-col gap-2.5">
            {alerts7d.map((a, i) => (
              <li key={i} className="flex items-start gap-2.5">
                {a.tone === "success" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-success" aria-label="Bom" /> : <AlertTriangle className={cn("mt-0.5 size-4 shrink-0", a.tone === "danger" ? "text-text-danger" : "text-[#9A6B00]")} aria-label={a.tone === "danger" ? "Crítico" : "Atenção"} />}
                <span><span className="block text-[12px] font-bold text-text-secondary">{a.day}</span><span className="text-[14px]">{a.text}</span></span>
              </li>
            ))}
          </ul>
          <Link href="/admin/estoque" className="mt-4 inline-block text-[14px] font-bold underline underline-offset-4">Ver estoque</Link>
        </Card>
      </motion.div>
    </div>
  );
}
