"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Clock, Lock, Store, Truck, X } from "lucide-react";
import { useState } from "react";
import {
  Banner, Button, EmptyState, FreeShippingProgress, Price, ProductImage, QuantityStepper, TextField, cn, ease, formatBRL, plural, useToast,
} from "@ds/components";
import { FREE_SHIPPING, productById, TEST_COUPON } from "../data";
import { totals, useCliente } from "../store";

type Quote = { id: string; icon: typeof Truck; label: string; when: string; price: number };

function quoteFor(free: boolean): Quote[] {
  return [
    { id: "rapida", icon: Truck, label: "Entrega rápida", when: "Hoje, até 20h", price: free ? 0 : 9.9 },
    { id: "agendada", icon: Clock, label: "Entrega agendada", when: "Amanhã, escolha o horário", price: free ? 0 : 6.9 },
    { id: "retirada", icon: Store, label: "Retirar na loja", when: "Pronto em cerca de 1h", price: 0 },
  ];
}

export function CartScreen() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const t = totals(state.cart, state.coupon);
  const ids = Object.keys(state.cart);

  const [cep, setCep] = useState("");
  const [cepError, setCepError] = useState<string>();
  const [cepDone, setCepDone] = useState<string | null>(null);
  const [cepLoading, setCepLoading] = useState(false);
  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState<string>();

  const setQty = (id: string, q: number) => {
    const prev = state.cart[id];
    dispatch({ type: "qty", id, qty: q });
    if (q === 0) {
      const p = productById(id);
      toast({ message: `${p.name} removido.`, actionLabel: "Desfazer", onAction: () => dispatch({ type: "qty", id, qty: prev }), duration: 5000 });
    }
  };

  const calcCep = () => {
    const digits = cep.replace(/\D/g, "");
    if (digits.length !== 8) {
      setCepError(`O CEP tem 8 números. ${digits.length < 8 ? `Faltam ${8 - digits.length}.` : "Confira o que foi digitado."}`);
      return;
    }
    setCepError(undefined);
    setCepLoading(true);
    setTimeout(() => {
      setCepLoading(false);
      setCepDone(`${digits.slice(0, 5)}-${digits.slice(5)}`);
    }, 600);
  };

  const applyCoupon = () => {
    if (code.trim().toUpperCase() === TEST_COUPON.code) {
      setCodeError(undefined);
      dispatch({ type: "coupon", code: TEST_COUPON.code });
      setCode("");
    } else {
      setCodeError("Não encontramos esse cupom. Confira as letras e tente de novo.");
    }
  };

  if (!ids.length)
    return (
      <div className="flex h-full flex-col bg-surface-base pt-[var(--top-inset)]">
        <h1 className="px-4 pt-2 font-display-italic text-[34px] font-extrabold leading-10">Carrinho</h1>
        <div className="flex flex-1 items-center">
          <EmptyState
            pose="carrinho"
            title="Seu carrinho está vazio."
            action={
              <Button size="lg" block onClick={() => dispatch({ type: "tab", tab: "home" })}>
                Ver ofertas da semana
              </Button>
            }
          >
            Que tal começar pelas ofertas? Arroz 5 kg por {formatBRL(24.9)}.
          </EmptyState>
        </div>
      </div>
    );

  const quotes = quoteFor(t.freeShipping);

  return (
    <div className="relative flex h-full flex-col bg-surface-base">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[var(--safe-top)] bg-surface-base/90 backdrop-blur-md" />
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-[190px] pt-[var(--top-inset)]">
        <div className="flex items-baseline justify-between px-4 pt-2">
          <h1 className="font-display-italic text-[34px] font-extrabold leading-10">Carrinho</h1>
          <span className="text-[15px] text-text-secondary" aria-live="polite">{plural(t.count, "item", "itens")}</span>
        </div>

        <AnimatePresence initial={false}>
          {state.offline && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <Banner tone="offline" title="Sem internet." className="mx-4 mt-4">
                Seu carrinho está salvo. Os valores abaixo são estimados e serão confirmados quando a conexão voltar.
              </Banner>
            </motion.div>
          )}
        </AnimatePresence>

        <FreeShippingProgress subtotal={t.subtotal} threshold={FREE_SHIPPING} className="mx-4 mt-4" />

        {/* Itens */}
        <ul className="mt-2 px-4" aria-label="Itens do carrinho">
          <AnimatePresence initial={false}>
            {ids.map((id) => {
              const p = productById(id);
              const q = state.cart[id];
              const saved = p.from ? (p.from - p.price) * q : 0;
              return (
                <motion.li
                  key={id}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0, x: -40 }}
                  transition={{ duration: 0.24, ease }}
                  className="overflow-hidden border-b border-border-divider"
                >
                  <div className="flex gap-3 py-4">
                    <button type="button" onClick={() => dispatch({ type: "open", id })} className="w-[72px] shrink-0 rounded-sm" aria-label={`Ver ${p.name}`}>
                      <ProductImage icon={p.icon} name={p.name} iconSize={28} className="rounded-sm" />
                    </button>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <button type="button" onClick={() => dispatch({ type: "open", id })} className="text-left text-callout" tabIndex={-1} aria-hidden>
                        {p.name}
                      </button>
                      <span className="text-caption text-text-secondary">{p.unit} · {formatBRL(p.price)} cada</span>
                      <div className="mt-2 flex items-end justify-between gap-2">
                        <div>
                          <Price value={p.price * q} size="sm" />
                          {saved > 0 && <span className="text-caption font-bold text-text-success">Você economiza {formatBRL(saved)}</span>}
                        </div>
                        <QuantityStepper value={q} onChange={(n) => setQty(id, n)} size="sm" itemName={p.name} />
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        {/* Frete e prazo */}
        <section aria-labelledby="frete" className="mt-8 px-4">
          <h2 id="frete" className="text-subtitle">Frete e prazo</h2>
          {cepDone ? (
            <div className="mt-3">
              <div className="flex items-center justify-between">
                <p className="text-[15px]">
                  Para o CEP <strong>{cepDone}</strong>
                  {state.offline && <span className="text-text-secondary"> (estimado)</span>}
                </p>
                <Button variant="ghost" size="sm" onClick={() => setCepDone(null)}>Trocar CEP</Button>
              </div>
              <ul className="mt-2 divide-y divide-border-divider rounded-md ring-1 ring-border-divider">
                {quotes.map(({ id, icon: Icon, label, when, price }) => (
                  <li key={id} className="flex items-center gap-3 px-4 py-3">
                    <Icon className="size-5 shrink-0 text-text-secondary" aria-hidden />
                    <span className="flex-1">
                      <span className="block text-[15px] font-bold">{label}</span>
                      <span className="block text-caption text-text-secondary">{when}</span>
                    </span>
                    <span className={cn("text-[15px] font-extrabold", price === 0 && "text-text-success")}>{price === 0 ? "Grátis" : formatBRL(price)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-caption text-text-secondary">Você escolhe a forma de receber ao finalizar.</p>
            </div>
          ) : (
            <TextField
              className="mt-3"
              label="CEP"
              hint="Para ver preço e prazo da entrega."
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="00000-000"
              maxLength={9}
              value={cep}
              error={cepError}
              onChange={(e) => {
                const d = e.target.value.replace(/\D/g, "").slice(0, 8);
                setCep(d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d);
              }}
              onKeyDown={(e) => e.key === "Enter" && calcCep()}
              trailing={
                <Button variant="secondary" size="md" className="h-12" onClick={calcCep} loading={cepLoading} loadingLabel="Calculando…">
                  Calcular
                </Button>
              }
            />
          )}
        </section>

        {/* Cupom */}
        <section aria-labelledby="cupom" className="mt-8 px-4">
          <h2 id="cupom" className="text-subtitle">Cupom de desconto</h2>
          {state.coupon ? (
            <div className="mt-3 flex items-center gap-3 rounded-md bg-status-success-tint px-4 py-3">
              <p className="flex-1 text-[15px]">
                <strong className="font-extrabold">{state.coupon}</strong> aplicado: 10% nos produtos.
              </p>
              <button type="button" onClick={() => dispatch({ type: "coupon", code: null })} aria-label={`Remover cupom ${state.coupon}`} className="flex size-11 items-center justify-center rounded-pill active:bg-white/60">
                <X className="size-5" aria-hidden />
              </button>
            </div>
          ) : (
            <TextField
              className="mt-3"
              label="Código do cupom"
              hint={`Cupom de teste: ${TEST_COUPON.code}`}
              autoCapitalize="characters"
              autoComplete="off"
              value={code}
              error={codeError}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && applyCoupon()}
              trailing={
                <Button variant="secondary" className="h-12" onClick={applyCoupon} disabled={!code.trim()}>
                  Aplicar
                </Button>
              }
            />
          )}
        </section>

        {/* Resumo */}
        <section aria-labelledby="resumo" className="mt-8 px-4">
          <h2 id="resumo" className="text-subtitle">Resumo do pedido</h2>
          <dl className="mt-3 space-y-2 text-[17px]">
            <div className="flex justify-between">
              <dt className="text-text-secondary">Produtos ({t.count})</dt>
              <dd className="tabular-nums">{formatBRL(t.full)}</dd>
            </div>
            {t.savings > 0 && (
              <div className="flex justify-between text-text-success">
                <dt>Descontos das ofertas</dt>
                <dd className="font-bold tabular-nums">−{formatBRL(t.savings)}</dd>
              </div>
            )}
            {t.couponOff > 0 && (
              <div className="flex justify-between text-text-success">
                <dt>Cupom {state.coupon}</dt>
                <dd className="font-bold tabular-nums">−{formatBRL(t.couponOff)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-text-secondary">Frete</dt>
              <dd className={cn(t.freeShipping && "font-bold text-text-success")}>{t.freeShipping ? "Grátis" : "Calculado ao finalizar"}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-border-divider pt-3">
              <dt className="text-[17px] font-extrabold">Total</dt>
              <dd>
                <Price value={t.total} size="md" />
              </dd>
            </div>
          </dl>
          {t.savings + t.couponOff > 0 && (
            <p className="mt-2 text-right text-[15px] font-bold text-text-success">Você economiza {formatBRL(t.savings + t.couponOff)} nesta compra.</p>
          )}
          <Button variant="secondary" size="lg" block className="mt-8" onClick={() => dispatch({ type: "tab", tab: "home" })}>
            Continuar comprando
          </Button>
        </section>
      </div>

      {/* Barra de fechamento */}
      <div className="absolute inset-x-0 bottom-[calc(59px+var(--tab-bottom))] z-20 border-t border-border-divider bg-surface-base/95 px-4 py-3 shadow-3 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-caption text-text-secondary">Total{state.offline ? " estimado" : ""}</span>
            <Price value={t.total} size="sm" />
          </div>
          <Button
            size="lg"
            className="flex-1"
            icon={<Lock className="size-4" aria-hidden />}
            onClick={() => toast({ message: "Finalizar compra é a próxima tela a ser desenhada.", duration: 3000 })}
          >
            Finalizar compra
          </Button>
        </div>
      </div>
    </div>
  );
}
