"use client";
import { Clock, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button, Chip, EmptyState, NavBar, SearchField, Sheet, Skeleton, cn, plural } from "@ds/components";
import { categories, normalize, products } from "../data";
import { useCliente, type PriceRange } from "../store";
import { ProductGrid } from "./shared";

export const priceRanges: Array<{ id: PriceRange; label: string; test: (p: number) => boolean }> = [
  { id: "ate10", label: "Até R$ 10", test: (p) => p <= 10 },
  { id: "10a30", label: "R$ 10 a R$ 30", test: (p) => p > 10 && p <= 30 },
  { id: "acima30", label: "Acima de R$ 30", test: (p) => p > 30 },
];

export function filterProducts(term: string, category: string, price: PriceRange) {
  const q = normalize(term.trim());
  const range = priceRanges.find((r) => r.id === price);
  return products.filter((p) => (!q || normalize(p.name).includes(q)) && (category === "todas" || p.category === category) && (!range || range.test(p.price)));
}

export function SearchScreen() {
  const { state, dispatch } = useCliente();
  const s = state.search;
  const input = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const before = s.committed === null && s.category === "todas" && s.price === "todos";
  const activeFilters = (s.category !== "todas" ? 1 : 0) + (s.price !== "todos" ? 1 : 0);
  const results = useMemo(() => filterProducts(s.committed ?? "", s.category, s.price), [s.committed, s.category, s.price]);
  const catLabel = categories.find((c) => c.id === s.category)?.label;

  useEffect(() => {
    if (before) input.current?.focus({ preventScroll: true });
    // só ao abrir
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = (term: string) => {
    dispatch({ type: "searchCommit", term });
    input.current?.blur();
    setLoading(true);
    setTimeout(() => setLoading(false), 450);
  };
  const retry = () => {
    dispatch({ type: "search", patch: { error: false } });
    setLoading(true);
    setTimeout(() => setLoading(false), 600);
  };

  const title = s.committed ? `“${s.committed}”` : s.category !== "todas" ? catLabel : "Todos os produtos";

  return (
    <div className="flex h-full flex-col bg-surface-base pt-[var(--top-inset)]">
      <NavBar title={before ? "Buscar" : undefined} onBack={() => dispatch({ type: "back" })} />
      <div className="flex items-center gap-2 px-4 pb-3">
        <SearchField
          ref={input}
          placeholder="Buscar arroz, café, frutas…"
          value={s.query}
          onChange={(e) => dispatch({ type: "search", patch: { query: e.target.value } })}
          onKeyDown={(e) => e.key === "Enter" && s.query.trim() && run(s.query)}
          onClear={() => {
            dispatch({ type: "search", patch: { query: "", committed: null, error: false } });
            input.current?.focus();
          }}
          className="flex-1 ring-[1.5px] ring-inset ring-border-field"
        />
        {!before && (
          <button
            type="button"
            onClick={() => dispatch({ type: "sheet", sheet: "filtros" })}
            aria-label={activeFilters ? `Filtros, ${activeFilters} ligado${activeFilters > 1 ? "s" : ""}` : "Filtros"}
            className={cn("relative flex size-12 shrink-0 items-center justify-center rounded-md ring-inset", activeFilters ? "bg-brand-wine text-text-on-brand" : "ring-[1.5px] ring-border-field active:bg-surface-sunken")}
          >
            <SlidersHorizontal className="size-5" aria-hidden />
            {activeFilters > 0 && <span aria-hidden className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-pill bg-brand-yellow text-[12px] font-extrabold text-brand-graphite">{activeFilters}</span>}
          </button>
        )}
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-28">
        {before ? (
          <>
            {state.recent.length > 0 && (
              <section aria-labelledby="recentes" className="pt-2">
                <div className="flex items-center justify-between">
                  <h2 id="recentes" className="text-subtitle">Buscas recentes</h2>
                  <Button variant="ghost" size="sm" onClick={() => dispatch({ type: "setRecent", items: [] })}>Limpar</Button>
                </div>
                <ul className="mt-1 divide-y divide-border-divider">
                  {state.recent.map((r) => (
                    <li key={r} className="flex items-center">
                      <button type="button" onClick={() => run(r)} className="flex min-h-12 flex-1 items-center gap-3 text-left text-body active:bg-surface-sunken">
                        <Clock className="size-5 text-text-secondary" aria-hidden />
                        {r}
                      </button>
                      <button type="button" aria-label={`Apagar “${r}” das recentes`} onClick={() => dispatch({ type: "setRecent", items: state.recent.filter((x) => x !== r) })} className="flex size-11 items-center justify-center rounded-pill text-text-secondary active:bg-surface-sunken">
                        <X className="size-4" aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <section aria-labelledby="explorar" className="pt-6">
              <h2 id="explorar" className="text-subtitle">Explore por categoria</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {categories.filter((c) => c.id !== "todas").map((c) => (
                  <Chip key={c.id} label={c.label} selected={false} onClick={() => dispatch({ type: "search", patch: { committed: "", category: c.id } })} />
                ))}
              </div>
            </section>
          </>
        ) : s.error ? (
          <EmptyState pose="pensativo" title="Não deu para buscar agora." action={<Button block onClick={retry}>Tentar novamente</Button>}>
            A conexão falhou no meio do caminho. Seus filtros continuam aqui.
          </EmptyState>
        ) : loading ? (
          <div aria-label="Buscando" className="grid grid-cols-2 gap-x-4 gap-y-6 pt-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-square w-full rounded-md" />
                <Skeleton className="h-5 w-1/2" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            ))}
          </div>
        ) : results.length ? (
          <>
            <div className="flex items-baseline justify-between gap-3 pt-1">
              <h2 className="min-w-0 truncate text-subtitle">{title}</h2>
              <span className="shrink-0 text-caption text-text-secondary" aria-live="polite">{plural(results.length, "produto", "produtos")}</span>
            </div>
            {activeFilters > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {s.category !== "todas" && <Chip label={`${catLabel} ✕`} selected onClick={() => dispatch({ type: "search", patch: { category: "todas" } })} />}
                {s.price !== "todos" && <Chip label={`${priceRanges.find((r) => r.id === s.price)?.label} ✕`} selected onClick={() => dispatch({ type: "search", patch: { price: "todos" } })} />}
              </div>
            )}
            <ProductGrid items={results} className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6" />
          </>
        ) : (
          <EmptyState
            pose="espiando"
            title={s.committed ? `Nenhum resultado para “${s.committed}”.` : "Nenhum produto com esses filtros."}
            action={
              activeFilters ? (
                <Button variant="secondary" block onClick={() => dispatch({ type: "search", patch: { category: "todas", price: "todos" } })}>Limpar filtros</Button>
              ) : (
                <Button variant="secondary" block onClick={() => dispatch({ type: "search", patch: { query: "", committed: null } })}>Buscar outra coisa</Button>
              )
            }
          >
            {activeFilters ? "Tire um dos filtros para ver mais produtos." : "Confira a grafia ou tente um nome mais curto, como “café”."}
          </EmptyState>
        )}
      </div>
    </div>
  );
}

/** Folha de filtros. Os filtros só valem ao tocar em “Ver produtos”; o número no botão mostra o que vem. */
export function FiltersSheet() {
  const { state, dispatch } = useCliente();
  const s = state.search;
  const open = state.sheet === "filtros";
  const [cat, setCat] = useState(s.category);
  const [price, setPrice] = useState<PriceRange>(s.price);
  useEffect(() => {
    if (open) {
      setCat(s.category);
      setPrice(s.price);
    }
  }, [open, s.category, s.price]);
  const n = filterProducts(s.committed ?? "", cat, price).length;
  const close = () => dispatch({ type: "sheet", sheet: null });

  return (
    <Sheet
      open={open}
      onClose={close}
      title="Filtros"
      footer={
        <div className="flex gap-3">
          <Button variant="ghost" size="lg" disabled={cat === "todas" && price === "todos"} onClick={() => { setCat("todas"); setPrice("todos"); }}>
            Limpar todos
          </Button>
          <Button size="lg" className="flex-1" disabled={n === 0} onClick={() => { dispatch({ type: "search", patch: { category: cat, price } }); close(); }}>
            {n === 0 ? "Nenhum produto" : `Ver ${plural(n, "produto", "produtos")}`}
          </Button>
        </div>
      }
    >
      <fieldset>
        <legend className="text-[17px] font-extrabold">Faixa de preço</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip label="Qualquer preço" selected={price === "todos"} onClick={() => setPrice("todos")} />
          {priceRanges.map((r) => (
            <Chip key={r.id} label={r.label} selected={price === r.id} onClick={() => setPrice(r.id)} />
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6">
        <legend className="text-[17px] font-extrabold">Categoria</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((c) => (
            <Chip key={c.id} label={c.label} selected={cat === c.id} onClick={() => setCat(c.id)} />
          ))}
        </div>
      </fieldset>
    </Sheet>
  );
}
