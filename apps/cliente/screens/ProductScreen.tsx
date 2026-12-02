"use client";
import { motion } from "framer-motion";
import { ChevronLeft, Heart } from "lucide-react";
import { useRef, useState } from "react";
import {
  AccordionItem, Button, IconButton, Price, ProductCard, ProductImage, QuantityStepper, SavingsBadge, Skeleton, cn, formatBRL, useToast,
} from "@ds/components";
import { productById, products } from "../data";
import { useCliente } from "../store";

export function ProductScreen({ id }: { id: string }) {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const p = productById(id);
  const [qty, setQty] = useState(1);
  const [photo, setPhoto] = useState(0);
  const gallery = useRef<HTMLDivElement>(null);
  const fav = state.favorites.includes(p.id);
  const inCart = state.cart[p.id] ?? 0;
  const view = state.productView;
  const related = products.filter((r) => r.category === p.category && r.id !== p.id).concat(products.filter((r) => r.from && r.category !== p.category)).slice(0, 6);

  const back = () => dispatch({ type: "back" });
  const addToCart = () => {
    dispatch({ type: "add", id: p.id, qty });
    toast({
      message: `${qty === 1 ? "1 unidade" : `${qty} unidades`} de ${p.name} no carrinho.`,
      actionLabel: "Ver carrinho",
      onAction: () => dispatch({ type: "tab", tab: "carrinho" }),
    });
    setQty(1);
  };

  const topBar = (
    <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-[var(--top-inset)]">
      <IconButton label="Voltar" tone="onImage" onClick={back}>
        <ChevronLeft className="size-6" aria-hidden />
      </IconButton>
      {view === "normal" && (
        <IconButton
          label={fav ? "Remover dos favoritos" : "Salvar nos favoritos"}
          tone="onImage"
          aria-pressed={fav}
          onClick={() => {
            dispatch({ type: "fav", id: p.id });
            toast({ message: fav ? "Removido dos favoritos." : "Salvo nos favoritos.", duration: 2000 });
          }}
        >
          <motion.span key={String(fav)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 15 }}>
            <Heart className={cn("size-[22px]", fav ? "fill-brand-red text-brand-red" : "text-text-primary")} aria-hidden />
          </motion.span>
        </IconButton>
      )}
    </div>
  );

  if (view === "carregando")
    return (
      <div className="relative h-full bg-surface-base" aria-busy="true" aria-label="Carregando produto">
        {topBar}
        <Skeleton className="aspect-square w-full rounded-none" />
        <div className="space-y-3 p-4">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-7 w-4/5" />
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="mt-4 h-10 w-1/2" />
          <Skeleton className="mt-6 h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
        </div>
      </div>
    );

  if (view === "erro")
    return (
      <div className="relative flex h-full flex-col bg-surface-base">
        {topBar}
        <div className="flex flex-1 flex-col justify-center px-6 pt-24 text-center">
          <h1 className="font-display-italic text-[24px] font-extrabold leading-7">Não conseguimos carregar este produto.</h1>
          <p className="mt-2 text-body text-text-secondary">Seu carrinho continua salvo. Tente de novo em instantes ou volte para a lista.</p>
          <div className="mt-8 flex flex-col gap-3">
            <Button size="lg" block onClick={() => dispatch({ type: "productView", value: "normal" })}>Tentar de novo</Button>
            <Button size="lg" variant="ghost" block onClick={back}>Voltar para a lista</Button>
          </div>
        </div>
      </div>
    );

  return (
    <div className="relative flex h-full flex-col bg-surface-base">
      {topBar}
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-40">
        {/* Fotos (espaços reservados até as fotos oficiais chegarem) */}
        <div className="relative">
          <div
            ref={gallery}
            onScroll={(e) => setPhoto(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
            aria-label="Fotos do produto"
          >
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-full shrink-0 snap-center">
                <ProductImage icon={p.icon} name={`${p.name}, foto ${i + 1} de 3`} iconSize={96} className="rounded-none" />
              </div>
            ))}
          </div>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5" aria-hidden>
            {[0, 1, 2].map((i) => (
              <span key={i} className={cn("h-1.5 rounded-pill transition-all duration-200", i === photo ? "w-5 bg-brand-graphite" : "w-1.5 bg-brand-graphite/30")} />
            ))}
          </div>
        </div>

        <div className="px-4 pt-5">
          {p.from && <SavingsBadge from={p.from} value={p.price} variant="amount" />}
          <h1 className="mt-2 text-[24px] font-extrabold leading-[30px]">{p.name}</h1>
          <p className="mt-1 text-body text-text-secondary">{p.unit}</p>
          <div className="mt-4 flex items-end justify-between gap-4">
            <Price value={p.price} from={p.from} size="lg" stripes />
            {p.unitPrice && <span className="pb-1 text-[15px] text-text-secondary">{p.unitPrice}</span>}
          </div>

          <div className="mt-6 border-t border-border-divider">
            <AccordionItem title="Descrição" defaultOpen>
              {p.description}
            </AccordionItem>
            <AccordionItem title="Informações">
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[15px]">
                {p.info.map(([k, v]) => (
                  <div key={k} className="contents">
                    <dt className="text-text-secondary">{k}</dt>
                    <dd className="font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            </AccordionItem>
          </div>
        </div>

        <section aria-labelledby="relacionados" className="mt-8">
          <h2 id="relacionados" className="px-4 text-subtitle">Você também pode gostar</h2>
          <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
            {related.map((r) => (
              <ProductCard
                key={r.id}
                layout="rail"
                product={r}
                quantity={state.cart[r.id] ?? 0}
                onAdd={() => {
                  dispatch({ type: "add", id: r.id, qty: 1 });
                  toast({ message: `${r.name} no carrinho.`, duration: 2000 });
                }}
                onQuantity={(q) => dispatch({ type: "qty", id: r.id, qty: q })}
                onOpen={() => dispatch({ type: "open", id: r.id })}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Barra de compra fixa */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-border-divider bg-surface-base/95 px-4 pb-[var(--bottom-inset)] pt-3 shadow-3 backdrop-blur-md">
        {inCart > 0 && <p className="mb-2 text-caption text-text-secondary">Você já tem {inCart} no carrinho.</p>}
        <div className="flex items-center gap-3">
          <QuantityStepper value={qty} onChange={setQty} min={1} itemName={p.name} />
          <Button size="lg" className="flex-1" onClick={addToCart}>
            Adicionar · {formatBRL(p.price * qty)}
          </Button>
        </div>
      </div>
    </div>
  );
}
