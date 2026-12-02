"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronRight, MapPin, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Button, Chip, Countdown, EmptyState, Logo, ProductCard, PromoCarousel, SearchField, Skeleton, SpeedStripes, StripeField, cn, ease, plural, stagger, useToast,
} from "@ds/components";
import { PromoTicker, usePromoSlides } from "./promos";
import { address, categories, normalize, offers, products, type Product } from "../data";
import { useCliente, type PriceRange } from "../store";

const priceRanges: Array<{ id: PriceRange; label: string; test: (p: number) => boolean }> = [
  { id: "ate10", label: "Até R$\u00A010", test: (p) => p <= 10 },
  { id: "10a30", label: "R$\u00A010 a R$\u00A030", test: (p) => p > 10 && p <= 30 },
  { id: "acima30", label: "Acima de R$\u00A030", test: (p) => p > 30 },
];

function Highlight({ text, term }: { text: string; term: string }) {
  const i = normalize(text).indexOf(normalize(term));
  if (!term || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <strong className="font-extrabold">{text.slice(i, i + term.length)}</strong>
      {text.slice(i + term.length)}
    </>
  );
}

export function HomeScreen() {
  const { state, dispatch } = useCliente();
  const { home, cart } = state;
  const toast = useToast();
  const scroller = useRef<HTMLDivElement>(null);
  const [collapsed, setCollapsed] = useState(false);
  const [loadingSuggest, setLoadingSuggest] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const promoSlides = usePromoSlides(
    () => document.getElementById("ofertas")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    (id) => {
      set({ category: id });
      scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
    },
  );

  const set = (patch: Partial<typeof home>) => dispatch({ type: "home", patch });
  const open = (id: string) => dispatch({ type: "open", id });
  const add = (p: Product) => {
    dispatch({ type: "add", id: p.id, qty: 1 });
    toast({ message: `${p.name} no carrinho.`, actionLabel: "Ver carrinho", onAction: () => dispatch({ type: "tab", tab: "carrinho" }), duration: 2600 });
  };

  // Sugestões enquanto digita: espera curta simulada para mostrar o estado "Buscando sugestões".
  useEffect(() => {
    if (home.query.trim().length < 2) return;
    setLoadingSuggest(true);
    const t = setTimeout(() => setLoadingSuggest(false), 450);
    return () => clearTimeout(t);
  }, [home.query]);

  const suggestions = useMemo(() => {
    const q = normalize(home.query.trim());
    if (q.length < 2) return [];
    return products.filter((p) => normalize(p.name).includes(q));
  }, [home.query]);

  const filtering = home.committed !== "" || home.category !== "todas" || home.price !== "todos";
  const results = useMemo(() => {
    const q = normalize(home.committed);
    const range = priceRanges.find((r) => r.id === home.price);
    return products.filter(
      (p) => (!q || normalize(p.name).includes(q)) && (home.category === "todas" || p.category === home.category) && (!range || range.test(p.price)),
    );
  }, [home.committed, home.category, home.price]);

  const showSuggest = home.suggesting && home.query.trim().length >= 2;
  const commit = (term: string) => {
    set({ committed: term.trim(), query: term.trim(), suggesting: false, category: "todas", price: "todos" });
    scroller.current?.scrollTo({ top: 0 });
  };
  const categoryLabel = categories.find((c) => c.id === home.category)?.label;
  const priceLabel = priceRanges.find((r) => r.id === home.price)?.label;

  return (
    <div className="flex h-full flex-col bg-surface-base">
      {/* Cabeçalho de marca: logo some ao rolar, a busca fica. */}
      <header className="relative z-20 bg-brand-red px-4 pb-4 pt-[var(--top-inset)]">
        <StripeField />
        <motion.div
          initial={false}
          animate={{ height: collapsed ? 0 : 56, opacity: collapsed ? 0 : 1 }}
          transition={{ duration: 0.22, ease }}
          className="relative flex items-center justify-between gap-3 overflow-hidden"
        >
          <Logo variant="branca" width={128} />
          <button type="button" className="flex min-h-11 min-w-0 items-center gap-1.5 rounded-sm text-right text-text-on-brand active:bg-brand-wine" onClick={() => toast({ message: "Cadastrar outros endereços entra numa próxima rodada.", duration: 2600 })}>
            <MapPin className="size-4 shrink-0" aria-hidden />
            <span className="flex min-w-0 flex-col leading-4">
              <span className="text-[12px] font-semibold">Entregar em</span>
              <span className="truncate text-[15px] font-extrabold">{address}</span>
            </span>
            <ChevronDown className="size-4 shrink-0" aria-hidden />
          </button>
        </motion.div>
        <div className={cn("relative transition-[margin] duration-200", collapsed ? "mt-0" : "mt-2")}>
          <SearchField
            placeholder="Buscar arroz, café, frutas…"
            value={home.query}
            onChange={(e) => set({ query: e.target.value, suggesting: true })}
            onFocus={() => set({ suggesting: true })}
            onKeyDown={(e) => {
              if (e.key === "Enter" && home.query.trim()) commit(home.query);
              if (e.key === "Escape") set({ suggesting: false });
            }}
            onClear={() => set({ query: "", committed: "", suggesting: false })}
          />
        </div>

        {/* Sugestões enquanto digita */}
        <AnimatePresence>
          {showSuggest && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16, ease }}
              className="absolute inset-x-4 top-full z-30 mt-2 overflow-hidden rounded-md bg-surface-base shadow-2 ring-1 ring-border-divider"
              role="listbox"
              aria-label="Sugestões de busca"
            >
              {loadingSuggest ? (
                <div className="space-y-3 p-4" aria-label="Buscando sugestões">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-5 w-1/2" />
                </div>
              ) : suggestions.length ? (
                <>
                  <ul>
                    {suggestions.slice(0, 5).map((p) => (
                      <li key={p.id}>
                        <button type="button" role="option" aria-selected={false} onClick={() => { set({ suggesting: false }); open(p.id); }} className="flex min-h-12 w-full items-center gap-3 px-4 text-left text-[17px] active:bg-surface-sunken">
                          <Search className="size-4 shrink-0 text-text-secondary" aria-hidden />
                          <span className="flex-1 truncate">
                            <Highlight text={p.name} term={home.query.trim()} />
                          </span>
                          <span className="text-caption text-text-secondary">{p.unit}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => commit(home.query)} className="flex min-h-12 w-full items-center justify-between border-t border-border-divider px-4 text-[17px] font-extrabold text-brand-red active:bg-surface-sunken">
                    Ver todos os resultados ({suggestions.length})
                    <ChevronRight className="size-5" aria-hidden />
                  </button>
                </>
              ) : (
                <p className="p-4 text-[17px]">
                  Nada encontrado para <strong>“{home.query.trim()}”</strong>. Confira a grafia ou tente o nome do produto.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <PromoTicker />

      {showSuggest && <button type="button" aria-label="Fechar sugestões" className="absolute inset-0 z-10 bg-brand-graphite/20" onClick={() => set({ suggesting: false })} />}

      <div
        ref={scroller}
        onScroll={(e) => setCollapsed(e.currentTarget.scrollTop > 24)}
        className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-28"
      >
        {/* Categorias */}
        <nav aria-label="Categorias" className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-1 pt-4">
          {categories.map((c) => (
            <Chip key={c.id} label={c.label} selected={home.category === c.id} onClick={() => set({ category: c.id })} />
          ))}
        </nav>

        <AnimatePresence initial={false}>
          {!filtering && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.24, ease }} className="overflow-hidden">
              {/* Promoções que passam sozinhas */}
              <PromoCarousel slides={promoSlides} className="mx-4 mt-4" />

              {/* Ofertas da semana */}
              <section aria-labelledby="ofertas" className="mt-8">
                <div className="px-4">
                  <h2 id="ofertas" className="flex items-center gap-2 font-display-italic text-[24px] font-black leading-7">
                    Ofertas da semana
                    <SpeedStripes size={24} animate />
                  </h2>
                  <p className="mt-1.5 flex items-center gap-2 text-caption font-bold text-text-secondary">
                    Terminam em
                    <Countdown seconds={2 * 86400 + 14 * 3600 + 3 * 60 + 41} />
                  </p>
                </div>
                <div ref={rail} className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1">
                  {offers.map((p, i) => (
                    <motion.div key={p.id} className="snap-start" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, ease, delay: stagger(i, 0.07) }}>
                      <ProductCard layout="rail" product={p} quantity={cart[p.id] ?? 0} onAdd={() => add(p)} onQuantity={(q) => dispatch({ type: "qty", id: p.id, qty: q })} onOpen={() => open(p.id)} />
                    </motion.div>
                  ))}
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Grade de produtos */}
        <section aria-labelledby="produtos" className="mt-8 px-4">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="produtos" className="min-w-0 truncate text-subtitle">
              {home.committed ? <>Resultados para “{home.committed}”</> : home.category !== "todas" ? categoryLabel : "Todos os produtos"}
            </h2>
            <span className="shrink-0 text-caption text-text-secondary" aria-live="polite">{plural(results.length, "produto", "produtos")}</span>
          </div>
          <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label="Filtrar por preço">
            {priceRanges.map((r) => (
              <Chip key={r.id} label={r.label} selected={home.price === r.id} onClick={() => set({ price: home.price === r.id ? "todos" : r.id })} />
            ))}
          </div>

          {results.length ? (
            <motion.ul layout className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6">
              <AnimatePresence initial={false}>
                {results.map((p, i) => (
                  <motion.li key={p.id} layout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.36, ease, delay: stagger(i % 2, 0.08) }}>
                    <ProductCard product={p} quantity={cart[p.id] ?? 0} onAdd={() => add(p)} onQuantity={(q) => dispatch({ type: "qty", id: p.id, qty: q })} onOpen={() => open(p.id)} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : home.committed && home.category === "todas" && home.price === "todos" ? (
            <EmptyState pose="pensativo" title={`Nada encontrado para “${home.committed}”.`} action={<Button variant="secondary" block onClick={() => dispatch({ type: "homeReset" })}>Limpar busca</Button>}>
              Confira a grafia ou busque pelo nome do produto, como “arroz”.
            </EmptyState>
          ) : (
            <EmptyState pose="espiando" title="Nenhum produto com esses filtros." action={<Button variant="secondary" block onClick={() => dispatch({ type: "homeReset" })}>Limpar filtros</Button>}>
              Filtros ligados: {[home.committed && `“${home.committed}”`, home.category !== "todas" && categoryLabel, priceLabel].filter(Boolean).join(", ")}.
            </EmptyState>
          )}
        </section>
      </div>
    </div>
  );
}
