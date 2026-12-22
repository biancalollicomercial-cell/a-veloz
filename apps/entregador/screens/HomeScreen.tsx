"use client";
import { motion } from "framer-motion";
import { Banknote, Bike, ChevronRight, Clock, MapPin, Star } from "lucide-react";
import { Banner, BrandHeader, Button, EmptyState, MotoRider, Reveal, cn, ease, stagger } from "@ds/components";
import { cashCount, courier, type Route } from "../data";
import { nextStop, useEntregador } from "../store";
import { km, mins, money, Stat } from "./shared";

function RouteCard({ r, i, disabled, onTake }: { r: Route; i: number; disabled: boolean; onTake: () => void }) {
  const cash = cashCount(r);
  return (
    <Reveal delay={stagger(i, 0.08)}>
      <article className="rounded-lg bg-surface-base p-4 shadow-1 ring-1 ring-inset ring-border-divider">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[13px] font-bold text-text-secondary">Rota {r.id}</p>
            <p className="font-display-italic text-[30px] font-black leading-9 text-brand-wine">{money(r.earnings)}</p>
          </div>
          <p className="flex items-center gap-1 rounded-pill bg-surface-sunken px-2.5 py-1 text-[13px] font-bold">
            <Clock className="size-3.5" aria-hidden />
            1º prazo {r.firstDeadline}
          </p>
        </div>
        <p className="mt-2 text-body">
          <strong>{r.stops.length} paradas</strong> · {km(r.km)} · {mins(r.minutes)}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[15px] text-text-secondary">
          <MapPin className="size-4 shrink-0" aria-hidden />
          {r.districts.join(", ")}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[15px] text-text-secondary">
          <Banknote className="size-4 shrink-0" aria-hidden />
          {cash ? `Cobrança na porta em ${cash} ${cash === 1 ? "parada" : "paradas"}` : "Sem cobrança na porta"}
        </p>
        <Button className="mt-4" block disabled={disabled} onClick={onTake}>
          Pegar esta rota
        </Button>
      </article>
    </Reveal>
  );
}

/** 2. Início: saudação, resumo do dia, rota em andamento e rotas disponíveis. */
export function HomeScreen() {
  const { state, dispatch } = useEntregador();
  const first = courier.name.split(" ")[0];
  const r = state.route;
  const done = r ? r.stops.filter((s) => state.stops[s.id]?.state !== "falta").length : 0;
  const next = nextStop(state);
  const todayDone = state.history.filter((h) => h.day === "Hoje" && h.ok).length + (r ? r.stops.filter((s) => state.stops[s.id]?.state === "entregue").length : 0);
  const todayEarn = state.statement.filter((e) => e.date === "Hoje").reduce((a, e) => a + e.value, 0);

  return (
    <div className="flex h-full flex-col bg-surface-sunken">
      <BrandHeader
        title={`Olá, ${first}`}
      >
        <p className="flex items-center gap-1.5 text-[15px] text-white/90"><Bike className="size-4" aria-hidden />{courier.vehicle} · placa {courier.plate}</p>
        <div className="mt-3 flex gap-2">
          <Stat tone="onBrand" label="Entregas hoje" value={todayDone} />
          <Stat tone="onBrand" label="Ganho previsto" value={money(todayEarn + (r?.earnings ?? 0))} />
          <Stat
            tone="onBrand"
            label="Avaliação"
            value={
              <span className="inline-flex items-center gap-1">
                {courier.rating.toLocaleString("pt-BR")}
                <Star className="size-4 fill-brand-yellow text-brand-yellow" aria-hidden />
              </span>
            }
          />
        </div>
      </BrandHeader>

      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-32 pt-4">
        {state.pending && (
          <Banner tone="warning" title="Cadastro pendente" className="mb-4">
            A loja está conferindo seus documentos. Você vê as rotas, mas só pode pegar depois da aprovação.
          </Banner>
        )}

        {r && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease }}
            onClick={() => dispatch({ type: "tab", tab: "rota" })}
            className="relative block w-full overflow-hidden rounded-lg bg-brand-graphite p-4 text-left text-white shadow-2"
          >
            <span className="flex items-center justify-between">
              <span className="text-[13px] font-extrabold uppercase tracking-wide text-brand-yellow">{state.phase === "coletar" ? "Coletar na loja" : "Rota em andamento"}</span>
              <ChevronRight className="size-5" aria-hidden />
            </span>
            <span className="mt-1 block text-[22px] font-extrabold leading-7">
              {state.phase === "coletar" ? `Rota ${r.id}: retire os pedidos` : next ? `Parada ${next.n}: ${next.customer.split(" ")[0]}` : "Tudo entregue"}
            </span>
            <span className="mt-0.5 block pr-24 text-[15px] text-white/80">
              {r.stops.length - done} {r.stops.length - done === 1 ? "parada restante" : "paradas restantes"} · ganho {money(r.earnings)}
            </span>
            <span className="mt-3 flex gap-1 pr-24" aria-hidden>
              {r.stops.map((s) => (
                <span key={s.id} className={cn("h-1.5 flex-1 rounded-pill", state.stops[s.id]?.state === "falta" ? "bg-white/20" : "bg-brand-yellow")} />
              ))}
            </span>
            <span className="absolute -bottom-1 right-2">
              <MotoRider size={84} moving={state.phase === "em-rota"} />
            </span>
          </motion.button>
        )}

        {state.queued && (
          <p className="mt-3 rounded-md bg-surface-base px-4 py-3 text-[15px] ring-1 ring-inset ring-border-divider">
            <strong>Próxima rota: {state.queued.id}</strong> · começa quando você terminar a atual.
          </p>
        )}

        <h2 className="mt-6 text-[20px] font-extrabold">Rotas disponíveis</h2>
        {state.available.length ? (
          <div className="mt-3 flex flex-col gap-3">
            {state.available.map((x, i) => (
              <RouteCard key={x.id} r={x} i={i} disabled={state.pending} onTake={() => dispatch({ type: "patch", patch: { offer: x, offerStart: 30 } })} />
            ))}
          </div>
        ) : (
          <div className="mt-2 rounded-lg bg-surface-base pb-4 ring-1 ring-inset ring-border-divider">
            <EmptyState pose="pensativo" title="Nenhuma rota disponível agora">
              Quando a loja liberar uma rota, ela aparece aqui e o celular avisa.
            </EmptyState>
          </div>
        )}
      </div>
    </div>
  );
}
