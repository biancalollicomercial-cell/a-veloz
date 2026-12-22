"use client";
import { motion } from "framer-motion";
import { Check, ChevronRight, CircleAlert, Package, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { Banner, Button, Dialog, EmptyState, Mascot, RouteMap, SpeedBurst, cn, ease, stagger, useToast, type MapStop } from "@ds/components";
import { payLabel, store } from "../data";
import { nextStop, useEntregador } from "../store";
import { km, mins, money, Stat } from "./shared";

/** 4. Rota: mapa, resumo e paradas. O título acompanha a fase: coletar na loja, depois em rota. */
export function RouteScreen() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const r = state.route;

  if (!r)
    return (
      <div className="flex h-full flex-col bg-surface-base pt-[var(--top-inset)]">
        <h1 className="px-4 pt-2 font-display-italic text-[34px] font-black leading-10">Rota</h1>
        <div className="flex flex-1 items-center pb-24">
          <EmptyState pose="pensativo" title="Você não tem rota agora" action={<Button onClick={() => dispatch({ type: "tab", tab: "inicio" })}>Ver rotas disponíveis</Button>}>
            Pegue uma rota no Início ou espere a próxima oferta da loja.
          </EmptyState>
        </div>
      </div>
    );

  const next = nextStop(state);
  const coletar = state.phase === "coletar";
  const finished = r.stops.filter((s) => state.stops[s.id]?.state !== "falta");
  const prevT = finished.length ? Math.max(...finished.map((s) => s.t)) : 0;
  const allDone = !next;
  const volumes = r.stops.reduce((a, s) => a + s.volumes, 0);
  const noGps = state.conn === "gps";
  const stops: MapStop[] = r.stops.map((s) => ({ t: s.t, n: s.n, state: state.stops[s.id]?.state !== "falta" ? "feita" : s.id === next?.id && !coletar ? "proxima" : "falta" }));

  return (
    <div className="flex h-full flex-col bg-surface-base">
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-36 pt-[var(--top-inset)]">
        <header className="flex items-end justify-between gap-3 px-4 pt-2">
          <div>
            <p className="text-[15px] font-bold text-text-secondary">Rota {r.id}</p>
            <motion.h1 key={state.phase} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease }} className="font-display-italic text-[34px] font-black leading-10">
              {coletar ? "Coletar na loja" : allDone ? "Rota concluída" : "Em rota"}
            </motion.h1>
          </div>
          <p className="mb-1 font-display-italic text-[22px] font-black text-brand-wine">{money(r.earnings)}</p>
        </header>

        <div className="px-4 pt-3">
          <RouteMap
            label={coletar ? "Mapa: você está na loja, com as paradas numeradas pela rota." : `Mapa: indo para a parada ${next?.n ?? r.stops.length}.`}
            progress={coletar ? 0 : prevT}
            live={!coletar && !allDone && !noGps}
            liveTo={next ? next.t - 0.03 : 1}
            liveSeconds={40}
            stops={stops}
            riderSize={64}
            noLocation={noGps}
          />
        </div>

        <div className="mt-3 flex gap-2 px-4">
          <Stat label="Paradas" value={`${finished.length}/${r.stops.length}`} />
          <Stat label="Distância" value={km(r.km)} />
          <Stat label="Tempo" value={mins(r.minutes)} />
        </div>

        {noGps && (
          <Banner tone="danger" title="Localização negada" className="mx-4 mt-3">
            Sem o GPS, a loja e o cliente não veem onde você está. Ative a localização para este app nos ajustes do celular.
          </Banner>
        )}

        {coletar && (
          <motion.section initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className="mx-4 mt-4 rounded-lg bg-surface-brand p-4" aria-label="Coleta">
            <p className="flex items-center gap-2 text-[17px] font-extrabold text-brand-wine">
              <Store className="size-5" aria-hidden />
              {store.name}
            </p>
            <p className="mt-1 text-body">
              Retire <strong>{volumes} volumes</strong> de {r.stops.length} pedidos no balcão de despacho. {store.address}.
            </p>
            <Button
              className="mt-4"
              size="lg"
              block
              onClick={() => {
                dispatch({ type: "patch", patch: { phase: "em-rota" } });
                toast({ message: `Rota iniciada. Primeira parada: ${r.stops[0].address}.`, duration: 2800 });
              }}
            >
              Peguei tudo, iniciar rota
            </Button>
          </motion.section>
        )}

        {allDone && !coletar && (
          <motion.section initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18 }} className="relative mx-4 mt-4 overflow-hidden rounded-lg bg-status-success-tint p-4" aria-label="Rota concluída">
            <SpeedBurst trigger={1} onMount radius={110} />
            <div className="relative flex items-center gap-3">
              <Mascot pose="guepardo-de-bone-vermelho-fazendo-joinha" size={84} />
              <div>
                <p className="text-[20px] font-extrabold leading-6">Mandou bem!</p>
                <p className="text-[15px] leading-5">{money(r.earnings)} entram no seu extrato de hoje.</p>
              </div>
            </div>
            <Button className="relative mt-3" block onClick={() => { dispatch({ type: "finishRoute" }); toast({ message: "Rota concluída e registrada no histórico.", duration: 2600 }); }}>
              Concluir rota
            </Button>
          </motion.section>
        )}

        <h2 className="mt-6 px-4 text-[20px] font-extrabold">Paradas</h2>
        <ol className="mt-2 flex flex-col gap-2 px-4">
          {r.stops.map((s, i) => {
            const st = state.stops[s.id];
            const isNext = s.id === next?.id && !coletar;
            return (
              <motion.li key={s.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease, delay: stagger(i) }}>
                <button
                  type="button"
                  onClick={() => dispatch({ type: "openStop", id: s.id })}
                  className={cn("flex w-full items-center gap-3 rounded-md p-3 text-left ring-inset active:bg-surface-sunken", isNext ? "bg-surface-base ring-2 ring-brand-red" : "bg-surface-base ring-1 ring-border-divider")}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-pill font-display-italic text-[18px] font-black",
                      st?.state === "entregue" ? "bg-status-success text-white" : st?.state === "problema" ? "bg-status-danger-tint text-text-danger" : isNext ? "bg-brand-red text-white" : "bg-surface-sunken",
                    )}
                  >
                    {st?.state === "entregue" ? <Check className="size-5" strokeWidth={3} /> : st?.state === "problema" ? <CircleAlert className="size-5" /> : s.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[17px] font-extrabold leading-6">
                      <span className="sr-only">Parada {s.n}: </span>
                      {s.customer}
                    </span>
                    <span className="block truncate text-[15px] text-text-secondary">{s.address}</span>
                    <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[13px] font-bold">
                      {st?.state === "entregue" ? (
                        <span className="text-text-success">Entregue às {st.at}</span>
                      ) : st?.state === "problema" ? (
                        <span className="text-text-danger">Não entregue</span>
                      ) : (
                        <>
                          <span>Prazo {s.deadline}</span>
                          <span className="inline-flex items-center gap-1">
                            <Package className="size-3.5" aria-hidden />
                            {s.volumes} {s.volumes === 1 ? "volume" : "volumes"}
                          </span>
                          {s.pay !== "app" && <span className="rounded-pill bg-brand-yellow px-2 text-brand-graphite">{payLabel[s.pay]}</span>}
                        </>
                      )}
                    </span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-text-secondary" aria-hidden />
                </button>
              </motion.li>
            );
          })}
        </ol>

        {!allDone && (
          <div className="mt-6 px-4">
            <Button variant="danger" block onClick={() => dispatch({ type: "patch", patch: { dialog: "devolver" } })}>
              Não consigo fazer esta rota
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/** 5. Devolver rota: motivo e aviso de possível multa. */
export function ReturnDialog() {
  const { state, dispatch } = useEntregador();
  const toast = useToast();
  const [reason, setReason] = useState("");
  const open = state.dialog === "devolver";
  useEffect(() => {
    if (open) setReason("");
  }, [open]);
  return (
    <Dialog
      open={open}
      onClose={() => dispatch({ type: "patch", patch: { dialog: null } })}
      title="Devolver esta rota?"
      confirmLabel="Devolver rota"
      destructive
      confirmDisabled={!reason.trim()}
      onConfirm={() => {
        dispatch({ type: "returnRoute" });
        toast({ message: "Rota devolvida. A loja vai oferecer para outro entregador.", duration: 3000 });
      }}
    >
      <p>Os pedidos voltam para a loja e a rota é oferecida para outra pessoa.</p>
      <p className="mt-2 flex gap-2 rounded-sm bg-status-warning-tint p-3 text-[15px] leading-5 text-text-primary">
        <CircleAlert className="mt-0.5 size-4 shrink-0 text-brand-earth" aria-hidden />
        Devolver depois de aceitar pode gerar multa. Se gerar, ela aparece em Ganhos e você pode contestar.
      </p>
      <label htmlFor="devolver-motivo" className="mt-3 block text-[15px] font-bold text-text-primary">
        Motivo
      </label>
      <textarea
        id="devolver-motivo"
        autoFocus
        rows={3}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Ex.: a moto quebrou no caminho para a loja"
        className="mt-1 w-full resize-none rounded-sm bg-surface-base px-3 py-2.5 text-[17px] text-text-primary outline-none ring-[1.5px] ring-inset ring-border-field placeholder:text-text-secondary focus:ring-2 focus:ring-brand-wine"
      />
    </Dialog>
  );
}
