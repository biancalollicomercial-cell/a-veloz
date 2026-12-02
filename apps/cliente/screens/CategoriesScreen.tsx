"use client";
import { Apple, Beef, ChevronRight, Croissant, CupSoda, Milk, SprayCan, Wheat, type LucideIcon } from "lucide-react";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { BrandHeader, Button, EmptyState, Float, Mascot, SearchField, ease, plural, stagger } from "@ds/components";
import { categories, normalize, products } from "../data";
import { useCliente } from "../store";
import { ProductGrid } from "./shared";

export const categoryIcon: Record<string, LucideIcon> = {
  mercearia: Wheat, hortifruti: Apple, padaria: Croissant, laticinios: Milk, carnes: Beef, bebidas: CupSoda, limpeza: SprayCan,
};
const real = categories.filter((c) => c.id !== "todas");

export function CategoriesScreen() {
  const { state, dispatch } = useCliente();
  const q = state.catQuery;
  const term = normalize(q.trim());

  const openCategory = (id: string) => {
    dispatch({ type: "search", patch: { query: "", committed: "", category: id, price: "todos", error: false } });
    dispatch({ type: "push", entry: { kind: "busca" } });
  };
  const openAll = () => openCategory("todas");

  const foundCats = useMemo(() => (term ? real.filter((c) => normalize(c.label).includes(term)) : []), [term]);
  const foundProducts = useMemo(() => (term ? products.filter((p) => normalize(p.name).includes(term)) : []), [term]);

  return (
    <div className="flex h-full flex-col bg-surface-base">
      <BrandHeader
        title="Categorias"
        aside={
          <Float amount={4} className="-mb-6 -mr-2">
            <Mascot pose="espiando" size={84} />
          </Float>
        }
      >
        <SearchField
          label="Buscar categoria ou produto"
          placeholder="Buscar categoria ou produto"
          value={q}
          onChange={(e) => dispatch({ type: "catQuery", value: e.target.value })}
          onClear={() => dispatch({ type: "catQuery", value: "" })}
        />
      </BrandHeader>

      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-28 pt-4">
        {!term ? (
          <>
            <section aria-labelledby="todas-cat" className="pt-2">
              <h2 id="todas-cat" className="text-subtitle">Todas as categorias</h2>
              <ul className="mt-3 grid grid-cols-2 gap-3">
                {real.map((c, i) => {
                  const Icon = categoryIcon[c.id];
                  const n = products.filter((p) => p.category === c.id).length;
                  return (
                    <motion.li key={c.id} initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.4, ease, delay: stagger(i, 0.05) }}>
                      <motion.button whileTap={{ scale: 0.95 }} type="button" onClick={() => openCategory(c.id)} className="group relative flex h-[112px] w-full flex-col justify-between overflow-hidden rounded-md bg-surface-brand p-3 text-left">
                        <span aria-hidden className="absolute -right-3 -top-6 h-24 w-6 -skew-x-[18deg] rounded-pill bg-brand-yellow/40" />
                        <span aria-hidden className="absolute right-6 -top-6 h-16 w-4 -skew-x-[18deg] rounded-pill bg-brand-yellow/25" />
                        <motion.span className="relative" initial={{ rotate: -12, scale: 0.7 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.1 + stagger(i, 0.05) }}>
                          <Icon className="size-8 text-brand-wine" strokeWidth={1.7} aria-hidden />
                        </motion.span>
                        <span className="relative">
                          <span className="block text-[17px] font-extrabold leading-5">{c.label}</span>
                          <span className="mt-0.5 block text-caption text-text-secondary">{plural(n, "produto em estoque", "produtos em estoque")}</span>
                        </span>
                      </motion.button>
                    </motion.li>
                  );
                })}
              </ul>
            </section>
            <Button variant="secondary" size="lg" block className="mt-6" onClick={openAll} trailing={<ChevronRight className="size-5" aria-hidden />}>
              Ver todos os produtos
            </Button>
          </>
        ) : foundCats.length + foundProducts.length === 0 ? (
          <EmptyState pose="pensativo" title={`Nada encontrado para “${q.trim()}”.`} action={<Button variant="secondary" block onClick={() => dispatch({ type: "catQuery", value: "" })}>Limpar busca</Button>}>
            Tente o nome de uma seção, como “padaria”, ou de um produto, como “leite”.
          </EmptyState>
        ) : (
          <>
            {foundCats.length > 0 && (
              <section aria-labelledby="cats-achadas" className="pt-2">
                <h2 id="cats-achadas" className="text-subtitle">Categorias</h2>
                <ul className="mt-2 divide-y divide-border-divider">
                  {foundCats.map((c) => {
                    const Icon = categoryIcon[c.id];
                    return (
                      <li key={c.id}>
                        <button type="button" onClick={() => openCategory(c.id)} className="flex min-h-[52px] w-full items-center gap-3 text-left active:bg-surface-sunken">
                          <span className="flex size-10 items-center justify-center rounded-sm bg-surface-brand"><Icon className="size-5 text-brand-earth" aria-hidden /></span>
                          <span className="flex-1 text-body font-bold">{c.label}</span>
                          <ChevronRight className="size-5 text-text-secondary" aria-hidden />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
            {foundProducts.length > 0 && (
              <section aria-labelledby="prods-achados" className="pt-6">
                <div className="flex items-baseline justify-between">
                  <h2 id="prods-achados" className="text-subtitle">Produtos encontrados</h2>
                  <span className="text-caption text-text-secondary" aria-live="polite">{plural(foundProducts.length, "produto", "produtos")}</span>
                </div>
                <ProductGrid items={foundProducts} className="mt-3 grid grid-cols-2 gap-x-4 gap-y-6" />
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
