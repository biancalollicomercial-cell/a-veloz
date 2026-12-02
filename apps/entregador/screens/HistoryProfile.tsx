"use client";
import { motion } from "framer-motion";
import { CircleCheck, CircleX, LoaderCircle, LogOut, ShieldCheck, Star } from "lucide-react";
import { BrandHeader, Button, Dialog, EmptyState, ListRow, cn, ease, stagger, useToast } from "@ds/components";
import { courier } from "../data";
import { useEntregador } from "../store";
import { Group, InfoRow, ProtoNote } from "./shared";

/** 12. Histórico: entregas feitas, por pedido. */
export function HistoryScreen() {
  const { state } = useEntregador();
  const days = [...new Set(state.history.map((h) => h.day))];
  const ok = state.history.filter((h) => h.ok).length;
  return (
    <div className="flex h-full flex-col bg-surface-sunken">
      <BrandHeader title="Histórico">
        {state.history.length > 0 && (
          <p className="text-[15px] text-white/90">
            {ok} {ok === 1 ? "entrega feita" : "entregas feitas"} nos últimos dias
          </p>
        )}
      </BrandHeader>
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-32 pt-4">
        {state.history.length ? (
          days.map((d) => (
            <section key={d} className="mb-4" aria-label={d}>
              <h2 className="mb-2 text-[15px] font-extrabold text-text-secondary">{d}</h2>
              <ul className="divide-y divide-border-divider overflow-hidden rounded-md bg-surface-base ring-1 ring-inset ring-border-divider">
                {state.history
                  .filter((h) => h.day === d)
                  .map((h, i) => (
                    <motion.li key={h.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3, ease, delay: stagger(i) }} className="flex items-center gap-3 px-4 py-3">
                      {h.ok ? <CircleCheck className="size-6 shrink-0 text-status-success" aria-label="Entregue" /> : <CircleX className="size-6 shrink-0 text-status-danger" aria-label="Não entregue" />}
                      <span className="min-w-0 flex-1">
                        <span className="block text-[17px] font-bold leading-6">Pedido {h.order}</span>
                        <span className="block truncate text-[15px] text-text-secondary">
                          {h.customer} · {h.district}
                        </span>
                        {h.note && <span className="block text-[13px] font-bold text-text-danger">{h.note}</span>}
                      </span>
                      <span className="shrink-0 text-[15px] font-bold tabular-nums">{h.time}</span>
                    </motion.li>
                  ))}
              </ul>
            </section>
          ))
        ) : (
          <div className="pt-10">
            <EmptyState pose="entrega" title="Nenhuma entrega ainda">
              Suas entregas aparecem aqui assim que você concluir a primeira rota.
            </EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}

function Dot({ tone, children }: { tone: "ok" | "warn" | "off"; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-bold">
      {tone === "warn" ? (
        <LoaderCircle className="size-4 animate-spin text-brand-earth" aria-hidden />
      ) : (
        <span aria-hidden className={cn("size-2.5 rounded-pill", tone === "ok" ? "bg-status-success" : "bg-status-danger")} />
      )}
      {children}
    </span>
  );
}

/** 13. Perfil: dados, cadastro, conexão (tempo real e GPS) e privacidade da localização. */
export function ProfileScreen() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const initials = courier.name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return (
    <div className="flex h-full flex-col bg-surface-base">
      <BrandHeader title="Perfil">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.1 }} className="flex items-center gap-3">
          <motion.span initial={{ scale: 0.5, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.15 }} aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-pill bg-brand-yellow font-display-italic text-[22px] font-black text-brand-graphite ring-4 ring-white/25">
            {initials}
          </motion.span>
          <div className="min-w-0">
            <p className="truncate text-[20px] font-extrabold leading-6">{courier.name}</p>
            <p className="flex items-center gap-1.5 text-[15px] text-white/90">
              <Star className="size-4 fill-brand-yellow text-brand-yellow" aria-hidden />
              {courier.rating.toLocaleString("pt-BR")} de avaliação · {courier.deliveries.toLocaleString("pt-BR")} entregas
            </p>
          </div>
        </motion.div>
      </BrandHeader>
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-32">
        <Group title="Conexão">
          <InfoRow label="Tempo real" value={state.conn === "reconectando" ? <Dot tone="warn">Reconectando…</Dot> : <Dot tone="ok">Conectado</Dot>} />
          <InfoRow label="GPS da rota" value={state.conn === "gps" ? <Dot tone="off">Desligado</Dot> : <Dot tone="ok">Ativo</Dot>} />
          {state.conn === "gps" && (
            <div className="px-4 py-3">
              <p className="text-[15px] leading-5">Sem permissão de localização, a loja não acompanha a rota e o cliente não vê a moto no mapa.</p>
              <Button
                className="mt-2"
                block
                onClick={() => {
                  dispatch({ type: "patch", patch: { conn: "ok" } });
                  toast({ message: "GPS ligado.", duration: 2000 });
                }}
              >
                Permitir localização
              </Button>
            </div>
          )}
        </Group>
        <p className="mx-4 mt-2 flex gap-2 text-[15px] leading-5 text-text-secondary">
          <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
          Sua localização é usada para a loja e o cliente acompanharem a entrega enquanto você tem uma rota.
        </p>
        <div className="mx-4 mt-2">
          <ProtoNote>Texto de privacidade provisório: a versão final vem da loja.</ProtoNote>
        </div>

        <Group title="Seus dados" delay={0.05}>
          <InfoRow label="E-mail" value={courier.email} />
          <InfoRow label="Telefone" value={courier.phone} />
          <InfoRow label="Veículo" value={courier.vehicle} />
          <InfoRow label="Placa" value={<span className="rounded-sm bg-surface-sunken px-2 py-0.5 font-bold tracking-wider">{courier.plate}</span>} />
          <InfoRow
            label="Cadastro"
            value={
              state.pending ? (
                <span className="rounded-pill bg-status-warning-tint px-2.5 py-1 text-[13px] font-extrabold ring-1 ring-inset ring-brand-yellow">Pendente</span>
              ) : (
                <span className="rounded-pill bg-status-success-tint px-2.5 py-1 text-[13px] font-extrabold text-text-success">Aprovado</span>
              )
            }
          />
          <InfoRow label="Total de entregas" value={courier.deliveries.toLocaleString("pt-BR")} />
        </Group>

        <Group title="Conta" delay={0.1}>
          <ListRow icon={LogOut} label="Sair" tone="danger" onClick={() => dispatch({ type: "patch", patch: { dialog: "sair" } })} />
        </Group>
      </div>
    </div>
  );
}

export function LogoutDialog() {
  const { state, dispatch } = useEntregador();
  return (
    <Dialog
      open={state.dialog === "sair"}
      onClose={() => dispatch({ type: "patch", patch: { dialog: null } })}
      title="Sair do app?"
      confirmLabel="Sair"
      destructive
      onConfirm={() => dispatch({ type: "patch", patch: { dialog: null, logged: false, loginDemo: null, stack: [], tab: "inicio" } })}
    >
      {state.route ? "Você tem uma rota em andamento. Enquanto estiver fora, a loja não recebe sua posição." : "Para voltar, é só entrar com o mesmo e-mail."}
    </Dialog>
  );
}
