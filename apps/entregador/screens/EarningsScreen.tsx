"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, CircleX, Clock, Target } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { BrandHeader, Button, Dialog, EmptyState, Segmented, cn, ease, stagger, useToast } from "@ds/components";
import type { Fine, FineStatus } from "../data";
import { useEntregador, type EarnTab } from "../store";
import { money } from "./shared";

const fineMeta: Record<FineStatus, { label: string; icon: typeof Clock; className: string }> = {
  aberta: { label: "Aberta", icon: CircleAlert, className: "bg-status-warning-tint text-text-primary ring-1 ring-inset ring-brand-yellow" },
  analise: { label: "Contestação em análise", icon: Clock, className: "bg-surface-sunken text-text-primary ring-1 ring-inset ring-border-field" },
  aceita: { label: "Contestação aceita", icon: CircleCheck, className: "bg-status-success-tint text-text-success" },
  mantida: { label: "Multa mantida", icon: CircleX, className: "bg-status-danger-tint text-text-danger" },
};

function List({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-2">{children}</div>;
}

function Item({ i, children, className }: { i: number; children: ReactNode; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease, delay: stagger(i) }} className={cn("rounded-md bg-surface-base p-4 ring-1 ring-inset ring-border-divider", className)}>
      {children}
    </motion.div>
  );
}

/** 10. Ganhos: Extrato, Metas e Multas. */
export function EarningsScreen() {
  const { state, dispatch } = useEntregador();
  const balance = state.statement.reduce((a, e) => a + e.value, 0);
  const tab = state.earnTab;
  const days = [...new Set(state.statement.map((e) => e.date))];

  return (
    <div className="flex h-full flex-col bg-surface-sunken">
      <BrandHeader title="Ganhos">
        <p className="text-[15px] font-bold text-white/85">Saldo desta semana</p>
        <motion.p key={balance} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display-italic text-[44px] font-black leading-[48px] text-brand-yellow">
          {money(balance)}
        </motion.p>
        <p className="text-[15px] text-white/85">Rotas concluídas, bônus e multas desta semana.</p>
      </BrandHeader>
      <div className="px-4 pt-3">
        <Segmented<EarnTab>
          label="Ver"
          value={tab}
          onChange={(v) => dispatch({ type: "patch", patch: { earnTab: v } })}
          options={[
            { id: "extrato", label: "Extrato" },
            { id: "metas", label: "Metas" },
            { id: "multas", label: "Multas" },
          ]}
        />
      </div>
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-32 pt-4">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={tab} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.2, ease }}>
            {tab === "extrato" &&
              (state.statement.length ? (
                days.map((d) => (
                  <section key={d} className="mb-4" aria-label={d}>
                    <h2 className="mb-2 text-[15px] font-extrabold text-text-secondary">{d}</h2>
                    <List>
                      {state.statement
                        .filter((e) => e.date === d)
                        .map((e, i) => (
                          <Item key={e.id} i={i} className="flex items-center justify-between gap-3">
                            <span className="min-w-0">
                              <span className="block text-[17px] font-bold leading-6">{e.label}</span>
                              <span className="block text-[15px] text-text-secondary">{e.detail}</span>
                            </span>
                            <span className={cn("shrink-0 text-[17px] font-extrabold tabular-nums", e.value < 0 ? "text-text-danger" : "text-text-success")}>
                              {e.value < 0 ? `− ${money(-e.value)}` : `+ ${money(e.value)}`}
                            </span>
                          </Item>
                        ))}
                    </List>
                  </section>
                ))
              ) : (
                <EmptyState pose="pensativo" title="Sem lançamentos nesta semana">
                  Cada rota concluída aparece aqui com o valor que entra no repasse.
                </EmptyState>
              ))}

            {tab === "metas" &&
              (state.goals.length ? (
                <List>
                  {state.goals.map((g, i) => {
                    const pct = Math.min(100, (g.done / g.total) * 100);
                    return (
                      <Item key={g.id} i={i}>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="flex items-center gap-2 text-[17px] font-extrabold">
                              <Target className="size-5 text-brand-red" aria-hidden />
                              {g.title}
                            </p>
                            <p className="text-[15px] text-text-secondary">{g.detail}</p>
                          </div>
                          <span className="shrink-0 rounded-pill bg-brand-yellow px-2.5 py-1 text-[13px] font-extrabold text-brand-graphite">+ {money(g.bonus)}</span>
                        </div>
                        <div className="mt-3 h-3 overflow-hidden rounded-pill bg-surface-sunken" role="progressbar" aria-valuemin={0} aria-valuemax={g.total} aria-valuenow={g.done} aria-label={g.title}>
                          <motion.div className="h-full rounded-pill bg-brand-red" initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.1 }} />
                        </div>
                        <p className="mt-2 flex justify-between text-[15px]">
                          <strong>
                            {g.done} de {g.total}
                          </strong>
                          <span className="text-text-secondary">{g.deadline}</span>
                        </p>
                      </Item>
                    );
                  })}
                </List>
              ) : (
                <EmptyState pose="pensativo" title="Nenhuma meta agora">
                  Quando a loja lançar uma meta com bônus, ela aparece aqui com o prazo.
                </EmptyState>
              ))}

            {tab === "multas" &&
              (state.fines.length ? (
                <List>
                  {state.fines.map((f, i) => (
                    <FineCard key={f.id} f={f} i={i} onContest={() => dispatch({ type: "patch", patch: { dialog: "contestar", contestId: f.id } })} />
                  ))}
                </List>
              ) : (
                <EmptyState pose="guepardo-de-bone-vermelho-fazendo-joinha" title="Nenhuma multa">
                  Tudo certo por aqui. Continue assim.
                </EmptyState>
              ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function FineCard({ f, i, onContest }: { f: Fine; i: number; onContest: () => void }) {
  const m = fineMeta[f.status];
  const Icon = m.icon;
  return (
    <Item i={i}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-text-secondary">
            {f.id} · {f.date}
          </p>
          <p className="text-[17px] font-extrabold leading-6">{f.reason}</p>
          <p className="text-[15px] text-text-secondary">{f.detail}</p>
        </div>
        <span className={cn("shrink-0 text-[17px] font-extrabold tabular-nums", f.status === "aceita" ? "text-text-secondary line-through" : "text-text-danger")}>{money(f.value)}</span>
      </div>
      <span className={cn("mt-2 inline-flex items-center gap-1.5 rounded-pill px-2.5 py-1 text-[13px] font-extrabold", m.className)}>
        <Icon className="size-4" aria-hidden />
        {m.label}
      </span>
      {f.decision && <p className="mt-2 text-[15px] leading-5">{f.decision}</p>}
      {f.status === "aberta" && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-[13px] text-text-secondary">{f.until}</span>
          <Button size="sm" variant="secondary" onClick={onContest}>
            Contestar
          </Button>
        </div>
      )}
    </Item>
  );
}

/** 11. Contestar multa: texto com no mínimo 10 caracteres. */
export function ContestDialog() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const [text, setText] = useState("");
  const open = state.dialog === "contestar";
  const fine = state.fines.find((f) => f.id === state.contestId);
  useEffect(() => {
    if (open) setText("");
  }, [open]);
  const n = text.trim().length;
  const ok = n >= 10;
  return (
    <Dialog
      open={open && !!fine}
      onClose={() => dispatch({ type: "patch", patch: { dialog: null, contestId: null } })}
      title={`Contestar multa ${fine?.id ?? ""}`}
      confirmLabel="Enviar contestação"
      confirmDisabled={!ok}
      onConfirm={() => {
        if (!fine) return;
        dispatch({ type: "contest", id: fine.id });
        toast({ message: "Contestação enviada. A decisão da loja aparece aqui.", duration: 3000 });
      }}
    >
      <p>
        {fine?.reason} · {fine && money(fine.value)}
      </p>
      <label htmlFor="contestar-texto" className="mt-3 block text-[15px] font-bold text-text-primary">
        Por que a multa não deveria valer?
      </label>
      <textarea
        id="contestar-texto"
        autoFocus
        rows={4}
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-describedby="contestar-conta"
        placeholder="Ex.: o pedido saiu da loja 25 minutos depois do horário previsto"
        className="mt-1 w-full resize-none rounded-sm bg-surface-base px-3 py-2.5 text-[17px] text-text-primary outline-none ring-[1.5px] ring-inset ring-border-field placeholder:text-text-secondary focus:ring-2 focus:ring-brand-wine"
      />
      <p id="contestar-conta" className={cn("mt-1 text-[13px]", ok ? "text-text-success" : "text-text-secondary")} aria-live="polite">
        {ok ? "Pronto para enviar." : `Escreva pelo menos 10 caracteres (faltam ${10 - n}).`}
      </p>
    </Dialog>
  );
}
