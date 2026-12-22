"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, Inbox, MapPin, Pencil, Phone, Plus, Search, Smartphone } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Card, DeskButton, DeskField, Modal, PageHeader, Pill, Select, StatusBadge, Table, cn, inputClass, textareaClass, useToast } from "@ds/components";
import { customerById, customers, noticeVars, orderTotal, pointsLog, subscribers, type Notice, type Plan } from "../data";
import { useAdmin } from "../store";
import { Empty, money, num } from "./ui";

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const digits = (s: string) => s.replace(/\D/g, "");

/* ====================== 9. Clientes ====================== */
export function CustomersPage() {
  const { state } = useAdmin();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const list = useMemo(() => {
    const t = norm(q.trim());
    const d = digits(q);
    return customers.filter((c) => !t || norm(c.name).includes(t) || c.email.includes(t) || (d.length >= 3 && (digits(c.phone).includes(d) || digits(c.cpf).includes(d))));
  }, [q]);
  const stats = (id: string) => {
    const os = state.orders.filter((o) => o.customer === id && o.status !== "cancelado");
    return { n: os.length, total: os.reduce((a, o) => a + orderTotal(o), 0) };
  };
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Clientes" description="Busque por nome, e-mail, telefone ou parte do CPF. O CPF aparece mascarado." />
      <div className="relative w-full max-w-[420px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary" aria-hidden />
        <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar cliente por nome, e-mail, telefone ou CPF" placeholder="Nome, e-mail, telefone ou CPF" className={cn(inputClass, "pl-9")} />
      </div>
      <Card pad={false}>
        {list.length ? (
          <Table caption="Clientes" head={["Cliente", "Telefone", "Bairro", "Cliente desde", { label: "Pedidos hoje", align: "right" }, { label: "Pontos", align: "right" }, "Plano"]}>
            {list.map((c) => {
              const s = stats(c.id);
              const sub = subscribers.find((x) => x.customer === c.id);
              return (
                <tr key={c.id} className="cursor-pointer hover:bg-surface-sunken" onClick={() => setOpen(c.id)}>
                  <td>
                    <button type="button" className="text-left" onClick={(e) => { e.stopPropagation(); setOpen(c.id); }}>
                      <span className="block font-bold hover:underline">{c.name}</span>
                      <span className="block text-[12px] text-text-secondary">{c.email}</span>
                    </button>
                  </td>
                  <td className="tabular-nums">{c.phone}</td>
                  <td>{c.district}</td>
                  <td>{c.since}</td>
                  <td className="text-right tabular-nums">{s.n || "·"}</td>
                  <td className="text-right font-bold tabular-nums">{num(c.points)}</td>
                  <td>{sub ? <Pill tone={sub.status === "ativo" ? "success" : "warning"}>{state.plans.find((p) => p.id === sub.plan)?.name}</Pill> : <span className="text-text-secondary">Sem plano</span>}</td>
                </tr>
              );
            })}
          </Table>
        ) : (
          <Empty title="Ninguém com esses dados" action={<DeskButton variant="secondary" onClick={() => setQ("")}>Limpar busca</DeskButton>}>Confira a grafia ou tente o telefone com DDD.</Empty>
        )}
      </Card>
      <CustomerModal id={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function CustomerModal({ id, onClose }: { id: string | null; onClose: () => void }) {
  const { state } = useAdmin();
  const c = id ? customerById(id) : null;
  const os = c ? state.orders.filter((o) => o.customer === c.id) : [];
  const sub = c ? subscribers.find((x) => x.customer === c.id) : undefined;
  return (
    <Modal open={!!c} onClose={onClose} size="lg" title={c?.name ?? ""} subtitle={c && `Cliente desde ${c.since}`} footer={<DeskButton variant="secondary" onClick={onClose}>Fechar</DeskButton>}>
      {c && (
        <div className="grid gap-6 md:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col gap-4 text-[14px]">
            <section>
              <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Contato</h3>
              <p className="mt-1">{c.email}</p>
              <p className="flex items-center gap-1.5"><Phone className="size-3.5" aria-hidden />{c.phone}</p>
              <p>CPF {c.cpf}</p>
              <p className="mt-1 flex items-start gap-1.5"><MapPin className="mt-0.5 size-3.5 shrink-0" aria-hidden />{c.address}, {c.district}</p>
            </section>
            <section className="grid grid-cols-2 gap-2">
              <div className="rounded-md bg-surface-sunken p-3">
                <p className="text-[12px] font-bold text-text-secondary">Pontos</p>
                <p className="font-display-italic text-[24px] font-black">{num(c.points)}</p>
              </div>
              <div className="rounded-md bg-surface-sunken p-3">
                <p className="text-[12px] font-bold text-text-secondary">Plano</p>
                <p className="text-[15px] font-extrabold">{sub ? state.plans.find((p) => p.id === sub.plan)?.name : "Nenhum"}</p>
                {sub && <p className="text-[12px] text-text-secondary">{sub.status} · próxima {sub.next}</p>}
              </div>
            </section>
          </div>
          <section>
            <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Pedidos recentes</h3>
            {os.length ? (
              <ul className="mt-2 divide-y divide-border-divider rounded-md ring-1 ring-inset ring-border-divider">
                {os.map((o) => (
                  <li key={o.id} className="flex items-center gap-3 px-3 py-2.5">
                    <span className="w-12 font-extrabold">{o.id}</span>
                    <span className="flex-1 text-[13px] text-text-secondary">Hoje, {o.created}</span>
                    <span className="tabular-nums">{money(orderTotal(o))}</span>
                    <StatusBadge status={o.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[14px] text-text-secondary">Nenhum pedido hoje. O histórico completo fica no app do cliente.</p>
            )}
          </section>
        </div>
      )}
    </Modal>
  );
}

/* ====================== 10. Planos mensais ====================== */
export function PlansPage() {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const [edit, setEdit] = useState<string | "novo" | null>(null);
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Planos mensais" description="Cestas que o cliente assina e recebe todo mês. Os planos e valores daqui são exemplos para validar." actions={<DeskButton icon={Plus} onClick={() => setEdit("novo")}>Novo plano</DeskButton>} />
      <div className="grid gap-4 lg:grid-cols-2">
        {state.plans.map((p, i) => (
          <motion.article key={p.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className={cn("relative overflow-hidden rounded-lg bg-surface-base p-5 shadow-1 ring-1 ring-inset ring-border-divider", !p.active && "opacity-70")}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display-italic text-[24px] font-black">{p.name}</h2>
                <p className="text-[14px] text-text-secondary">{p.subscribers} assinantes</p>
              </div>
              <p className="text-right"><span className="font-display-italic text-[28px] font-black text-brand-wine">{money(p.price)}</span><span className="block text-[12px] text-text-secondary">por mês</span></p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Na cesta</h3>
                <ul className="mt-1 text-[14px]">{p.basket.map((b) => <li key={b}>· {b}</li>)}</ul>
              </div>
              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Vantagens</h3>
                <ul className="mt-1 text-[14px]">{p.benefits.map((b) => <li key={b}>· {b}</li>)}</ul>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Pill tone={p.active ? "success" : "neutral"}>{p.active ? "Aberto para assinar" : "Fechado para novos"}</Pill>
              <DeskButton variant="ghost" icon={Pencil} className="ml-auto h-8 px-2.5 text-[13px]" onClick={() => setEdit(p.id)}>Editar</DeskButton>
              <DeskButton
                variant="secondary"
                className="h-8 px-3 text-[13px]"
                onClick={() => {
                  set({ plans: state.plans.map((x) => (x.id === p.id ? { ...x, active: !x.active } : x)) });
                  log(`${p.active ? "Fechou" : "Abriu"} o plano para novas assinaturas`, p.name);
                  toast({ message: p.active ? "Quem já assina continua recebendo." : "Plano aberto de novo.", duration: 2400 });
                }}
              >
                {p.active ? "Fechar para novos" : "Abrir"}
              </DeskButton>
            </div>
          </motion.article>
        ))}
      </div>
      <Card title="Assinantes" pad={false}>
        <Table caption="Assinantes" head={["Cliente", "Plano", "Desde", "Próxima entrega", "Situação"]}>
          {subscribers.map((s) => (
            <tr key={s.customer}>
              <td className="font-bold">{customerById(s.customer).name}</td>
              <td>{state.plans.find((p) => p.id === s.plan)?.name}</td>
              <td>{s.since}</td>
              <td className="tabular-nums">{s.next}</td>
              <td><Pill tone={s.status === "ativo" ? "success" : s.status === "pausado" ? "neutral" : "warning"}>{s.status[0].toUpperCase() + s.status.slice(1)}</Pill></td>
            </tr>
          ))}
        </Table>
      </Card>
      <PlanModal id={edit} onClose={() => setEdit(null)} />
    </div>
  );
}

function PlanModal({ id, onClose }: { id: string | "novo" | null; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const p = state.plans.find((x) => x.id === id);
  const [f, setF] = useState({ name: "", price: "", basket: "", benefits: "" });
  const [tried, setTried] = useState(false);
  useEffect(() => {
    setTried(false);
    setF(p ? { name: p.name, price: p.price.toFixed(2).replace(".", ","), basket: p.basket.join("\n"), benefits: p.benefits.join("\n") } : { name: "", price: "", basket: "", benefits: "" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  const price = Number(f.price.replace(/[^\d,]/g, "").replace(",", "."));
  const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);
  const err = { name: !f.name.trim() ? "Dê um nome ao plano." : undefined, price: !(price > 0) ? "Informe o valor mensal." : undefined, basket: !lines(f.basket).length ? "Coloque ao menos um item." : undefined };
  const bad = (k: keyof typeof err) => (tried ? err[k] : undefined);
  return (
    <Modal
      open={!!id}
      onClose={onClose}
      title={p ? `Editar ${p.name}` : "Novo plano"}
      footer={
        <>
          <DeskButton variant="secondary" onClick={onClose}>Cancelar</DeskButton>
          <DeskButton
            onClick={() => {
              setTried(true);
              if (Object.values(err).some(Boolean)) return;
              const next: Plan = { id: p?.id ?? `p${Date.now()}`, name: f.name.trim(), price, basket: lines(f.basket), benefits: lines(f.benefits), subscribers: p?.subscribers ?? 0, active: p?.active ?? true };
              set({ plans: p ? state.plans.map((x) => (x.id === p.id ? next : x)) : [...state.plans, next] });
              log(p ? (p.price !== price ? `Mudou o valor de ${money(p.price)} para ${money(price)}` : "Editou o plano") : "Criou o plano", next.name);
              toast({ message: p && p.price !== price ? "Novo valor vale a partir da próxima cobrança de cada assinante." : "Plano salvo.", duration: 3000 });
              onClose();
            }}
          >
            Salvar
          </DeskButton>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <DeskField label="Nome" error={bad("name")}>{(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("name")} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={inputClass} />}</DeskField>
        <DeskField label="Valor por mês (R$)" error={bad("price")}>{(i, d) => <input id={i} aria-describedby={d} aria-invalid={!!bad("price")} inputMode="decimal" value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })} className={inputClass} />}</DeskField>
        <DeskField label="Itens da cesta" hint="Um por linha." error={bad("basket")} className="sm:col-span-2">{(i, d) => <textarea id={i} aria-describedby={d} aria-invalid={!!bad("basket")} value={f.basket} onChange={(e) => setF({ ...f, basket: e.target.value })} className={cn(textareaClass, "min-h-[120px]")} />}</DeskField>
        <DeskField label="Vantagens" hint="Uma por linha." className="sm:col-span-2">{(i, d) => <textarea id={i} aria-describedby={d} value={f.benefits} onChange={(e) => setF({ ...f, benefits: e.target.value })} className={textareaClass} />}</DeskField>
      </div>
    </Modal>
  );
}

/* ====================== 11. Fidelidade ====================== */
export function LoyaltyPage() {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const [rules, setRules] = useState(state.loyalty);
  const [who, setWho] = useState("c1");
  const [newReward, setNewReward] = useState(false);
  const c = customerById(who);
  const hist = pointsLog[who] ?? [];
  const changed = JSON.stringify(rules) !== JSON.stringify(state.loyalty);
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Fidelidade" description="Como o cliente ganha pontos e o que pode trocar. Os números daqui são exemplos para a loja validar." />
      <div className="grid gap-4 xl:grid-cols-[1fr_1.2fr]">
        <Card title="Regras">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              set({ loyalty: rules });
              log(`Mudou as regras de pontos: ${rules.perReal} por real, validade de ${rules.expiryMonths} meses, mínimo ${money(rules.minOrder)}`, "Fidelidade");
              toast({ message: "Regras salvas. Valem para os próximos pedidos.", duration: 2600 });
            }}
          >
            <div className="grid grid-cols-3 gap-3">
              <DeskField label="Pontos por real">{(i) => <input id={i} type="number" min={1} max={10} value={rules.perReal} onChange={(e) => setRules({ ...rules, perReal: Math.max(1, Number(e.target.value)) })} className={inputClass} />}</DeskField>
              <DeskField label="Validade (meses)">{(i) => <input id={i} type="number" min={1} max={36} value={rules.expiryMonths} onChange={(e) => setRules({ ...rules, expiryMonths: Math.max(1, Number(e.target.value)) })} className={inputClass} />}</DeskField>
              <DeskField label="Pedido mínimo (R$)">{(i) => <input id={i} type="number" min={0} value={rules.minOrder} onChange={(e) => setRules({ ...rules, minOrder: Math.max(0, Number(e.target.value)) })} className={inputClass} />}</DeskField>
            </div>
            <p className="rounded-sm bg-surface-sunken px-3 py-2.5 text-[14px]">
              Um pedido de {money(100)} rende <strong>{100 * rules.perReal} pontos</strong>, que valem por {rules.expiryMonths} meses. Pedidos abaixo de {money(rules.minOrder)} não pontuam.
            </p>
            <div className="flex justify-end"><DeskButton type="submit" disabled={!changed}>Salvar regras</DeskButton></div>
          </form>
        </Card>
        <Card title="Recompensas" action={<DeskButton variant="ghost" icon={Plus} className="h-8 px-2.5 text-[13px]" onClick={() => setNewReward(true)}>Nova</DeskButton>} pad={false}>
          <Table caption="Recompensas" head={["Recompensa", { label: "Custa", align: "right" }, { label: "Trocas", align: "right" }, "Situação", { label: "", align: "right" }]}>
            {state.rewards.map((r) => (
              <tr key={r.id}>
                <td className="font-bold">{r.name}</td>
                <td className="text-right tabular-nums">{num(r.cost)} pts</td>
                <td className="text-right tabular-nums">{num(r.redeemed)}</td>
                <td><Pill tone={r.active ? "success" : "neutral"}>{r.active ? "Ativa" : "Pausada"}</Pill></td>
                <td className="text-right">
                  <DeskButton variant="ghost" className="h-8 px-2.5 text-[13px]" onClick={() => { set({ rewards: state.rewards.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x)) }); log(`${r.active ? "Pausou" : "Reativou"} a recompensa`, r.name); }}>
                    {r.active ? "Pausar" : "Reativar"}
                  </DeskButton>
                </td>
              </tr>
            ))}
          </Table>
        </Card>
      </div>
      <Card title="Consultar pontos de um cliente">
        <div className="grid gap-5 md:grid-cols-[280px_1fr]">
          <div className="flex flex-col gap-3">
            <DeskField label="Cliente">{(i) => <Select id={i} value={who} onChange={(e) => setWho(e.target.value)}>{customers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select>}</DeskField>
            <div className="rounded-md bg-brand-red p-4 text-white">
              <p className="text-[13px] font-bold text-white/85">Saldo de {c.name.split(" ")[0]}</p>
              <AnimatePresence mode="wait">
                <motion.p key={who} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="font-display-italic text-[36px] font-black leading-10">{num(c.points)} pts</motion.p>
              </AnimatePresence>
              <p className="text-[13px] text-white/85">Dá para trocar: {state.rewards.filter((r) => r.active && r.cost <= c.points).map((r) => r.name).join(", ") || "nada ainda"}</p>
            </div>
          </div>
          <div>
            <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-text-secondary">Extrato</h3>
            {hist.length ? (
              <ul className="mt-2 divide-y divide-border-divider">
                {hist.map(([d, t, v], i) => (
                  <li key={i} className="flex items-center gap-3 py-2">
                    <span className="w-24 text-[13px] text-text-secondary">{d}</span>
                    <span className="flex-1 text-[14px]">{t}</span>
                    <span className={cn("font-extrabold tabular-nums", v > 0 ? "text-status-success" : "text-text-danger")}>{v > 0 ? `+${v}` : v}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-[14px] text-text-secondary">O extrato detalhado deste cliente não está no protótipo. Escolha a Marina Lopes para ver um exemplo.</p>
            )}
          </div>
        </div>
      </Card>
      <RewardModal open={newReward} onClose={() => setNewReward(false)} />
    </div>
  );
}

function RewardModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, set, log } = useAdmin();
  const [name, setName] = useState("");
  const [cost, setCost] = useState(500);
  const [tried, setTried] = useState(false);
  useEffect(() => { setName(""); setCost(500); setTried(false); }, [open]);
  const err = !name.trim() ? "Diga o que o cliente ganha." : undefined;
  return (
    <Modal open={open} onClose={onClose} size="sm" title="Nova recompensa" footer={<><DeskButton variant="secondary" onClick={onClose}>Cancelar</DeskButton><DeskButton onClick={() => { setTried(true); if (err) return; set({ rewards: [...state.rewards, { id: `r${Date.now()}`, name: name.trim(), cost, redeemed: 0, active: true }] }); log("Criou a recompensa", name.trim()); onClose(); }}>Criar</DeskButton></>}>
      <div className="flex flex-col gap-4">
        <DeskField label="O cliente ganha" error={tried ? err : undefined}>{(i, d) => <input id={i} aria-describedby={d} aria-invalid={tried && !!err} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Pão de queijo 400 g" className={inputClass} />}</DeskField>
        <DeskField label="Custa (pontos)">{(i) => <input id={i} type="number" min={50} step={50} value={cost} onChange={(e) => setCost(Math.max(50, Number(e.target.value)))} className={inputClass} />}</DeskField>
      </div>
    </Modal>
  );
}

/* ====================== 12. Notificações ====================== */
const sample: Record<string, string> = { "{nome}": "Marina", "{pedido}": "4827", "{item}": "Café torrado e moído", "{entregador}": "Rafael", "{minutos}": "15", "{codigo}": "8305", "{hora}": "12:42", "{motivo}": "Cliente pediu para cancelar." };
const fill = (s: string) => noticeVars.reduce((a, v) => a.split(v).join(sample[v]), s);

export function NoticesPage() {
  const { state, set, log } = useAdmin();
  const toast = useToast();
  const [sel, setSel] = useState(0);
  const [draft, setDraft] = useState<Notice>(state.notices[0]);
  const [field, setField] = useState<"title" | "text">("text");
  const refs = { title: useRef<HTMLInputElement>(null), text: useRef<HTMLTextAreaElement>(null) };
  useEffect(() => setDraft(state.notices[sel]), [sel, state.notices]);
  const dirty = JSON.stringify(draft) !== JSON.stringify(state.notices[sel]);
  const insert = (v: string) => {
    const el = refs[field].current;
    const cur = draft[field];
    const at = el?.selectionStart ?? cur.length;
    const end = el?.selectionEnd ?? at;
    setDraft({ ...draft, [field]: cur.slice(0, at) + v + cur.slice(end) });
    requestAnimationFrame(() => { el?.focus(); el?.setSelectionRange(at + v.length, at + v.length); });
  };
  const err = { title: !draft.title.trim() ? "O título não pode ficar vazio." : draft.title.length > 50 ? "Até 50 letras para caber na tela do celular." : undefined, text: !draft.text.trim() ? "Escreva a mensagem." : undefined, channel: !draft.push && !draft.inbox ? "Escolha ao menos um canal." : undefined };
  const ok = !Object.values(err).some(Boolean);
  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="Notificações" description="O que o cliente recebe em cada etapa do pedido, no celular e na caixa de entrada do app." />
      <div className="grid gap-4 xl:grid-cols-[260px_1fr_320px]">
        <nav aria-label="Etapas do pedido">
          <ul className="flex flex-col gap-1">
            {state.notices.map((n, i) => (
              <li key={n.stage}>
                <button type="button" aria-current={sel === i || undefined} onClick={() => setSel(i)} className={cn("flex w-full items-center gap-2 rounded-sm px-3 py-2.5 text-left text-[14px] font-bold", sel === i ? "bg-brand-graphite text-white" : "hover:bg-surface-sunken")}>
                  <span className="flex-1">{n.stage}</span>
                  {n.push && <Smartphone className="size-3.5 opacity-70" aria-label="Push" />}
                  {n.inbox && <Inbox className="size-3.5 opacity-70" aria-label="Caixa de entrada" />}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <Card title={draft.stage}>
          <div className="flex flex-col gap-4">
            <DeskField label={`Título · ${draft.title.length}/50`} error={err.title}>
              {(i, d) => <input id={i} ref={refs.title} aria-describedby={d} aria-invalid={!!err.title} value={draft.title} onFocus={() => setField("title")} onChange={(e) => setDraft({ ...draft, title: e.target.value })} className={inputClass} />}
            </DeskField>
            <DeskField label="Mensagem" error={err.text}>
              {(i, d) => <textarea id={i} ref={refs.text} aria-describedby={d} aria-invalid={!!err.text} value={draft.text} onFocus={() => setField("text")} onChange={(e) => setDraft({ ...draft, text: e.target.value })} className={textareaClass} />}
            </DeskField>
            <div>
              <p className="text-[14px] font-bold">Inserir no {field === "title" ? "título" : "texto"}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {noticeVars.map((v) => (
                  <button key={v} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => insert(v)} className="rounded-pill bg-surface-sunken px-2.5 py-1 font-mono text-[13px] font-bold hover:bg-surface-brand">{v}</button>
                ))}
              </div>
            </div>
            <fieldset>
              <legend className="text-[14px] font-bold">Canais</legend>
              <div className="mt-1.5 flex flex-wrap gap-4">
                <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" checked={draft.push} onChange={(e) => setDraft({ ...draft, push: e.target.checked })} className="size-4 accent-[#8E131F]" />Push no celular</label>
                <label className="flex items-center gap-2 text-[14px]"><input type="checkbox" checked={draft.inbox} onChange={(e) => setDraft({ ...draft, inbox: e.target.checked })} className="size-4 accent-[#8E131F]" />Caixa de entrada do app</label>
              </div>
              {err.channel && <p className="mt-1 text-[13px] font-bold text-text-danger">{err.channel}</p>}
            </fieldset>
            <div className="flex justify-end gap-2">
              <DeskButton variant="secondary" disabled={!dirty} onClick={() => setDraft(state.notices[sel])}>Desfazer</DeskButton>
              <DeskButton
                disabled={!dirty || !ok}
                onClick={() => {
                  set({ notices: state.notices.map((n, i) => (i === sel ? draft : n)) });
                  log("Editou o modelo de notificação", draft.stage);
                  toast({ message: `Modelo de "${draft.stage}" salvo.`, duration: 2400 });
                }}
              >
                Salvar modelo
              </DeskButton>
            </div>
          </div>
        </Card>
        <div aria-label="Prévia no celular" className="flex flex-col gap-3">
          <p className="text-[14px] font-bold text-text-secondary">Prévia com dados de exemplo</p>
          <div className="rounded-[28px] bg-brand-graphite p-3">
            <div className="rounded-[20px] bg-[linear-gradient(160deg,#5b2a2e,#241b1b)] p-3 pt-8">
              <p className="mb-3 text-center font-display-italic text-[40px] font-black text-white/90">12:10</p>
              <AnimatePresence mode="wait">
                {draft.push ? (
                  <motion.div key={`p${sel}`} initial={{ opacity: 0, y: -12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="rounded-[16px] bg-white/90 p-3 backdrop-blur">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase text-text-secondary"><Bell className="size-3" aria-hidden />A Veloz · agora</p>
                    <p className="mt-0.5 text-[14px] font-extrabold leading-5">{fill(draft.title) || "Sem título"}</p>
                    <p className="text-[13px] leading-[18px]">{fill(draft.text)}</p>
                  </motion.div>
                ) : (
                  <motion.p key="np" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-6 text-center text-[13px] text-white/70">Sem push nesta etapa.</motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
          {draft.inbox && (
            <div className="rounded-md bg-surface-base p-3 ring-1 ring-inset ring-border-divider">
              <p className="flex items-center gap-2 text-[12px] font-bold text-text-secondary"><Inbox className="size-3.5" aria-hidden />Caixa de entrada do app</p>
              <p className="mt-1 text-[14px] font-extrabold">{fill(draft.title)}</p>
              <p className="text-[13px]">{fill(draft.text)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
