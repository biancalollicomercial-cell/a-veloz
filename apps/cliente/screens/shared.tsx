"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCard, ease, useToast } from "@ds/components";
import type { Product } from "../data";
import { useCliente } from "../store";

/** Adicionar com toast e atalho para o carrinho, igual em todas as listas. */
export function useAddToCart() {
  const { dispatch } = useCliente();
  const toast = useToast();
  return (p: Product) => {
    dispatch({ type: "add", id: p.id, qty: 1 });
    toast({ message: `${p.name} no carrinho.`, actionLabel: "Ver carrinho", onAction: () => dispatch({ type: "tab", tab: "carrinho" }), duration: 2600 });
  };
}

/** Grade de produtos em duas colunas, usada na busca, nas categorias e nos favoritos. */
export function ProductGrid({ items, className }: { items: Product[]; className?: string }) {
  const { state, dispatch } = useCliente();
  const add = useAddToCart();
  return (
    <motion.ul layout className={className ?? "grid grid-cols-2 gap-x-4 gap-y-6"}>
      <AnimatePresence initial={false}>
        {items.map((p) => (
          <motion.li key={p.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.2, ease }}>
            <ProductCard product={p} quantity={state.cart[p.id] ?? 0} onAdd={() => add(p)} onQuantity={(q) => dispatch({ type: "qty", id: p.id, qty: q })} onOpen={() => dispatch({ type: "open", id: p.id })} />
          </motion.li>
        ))}
      </AnimatePresence>
    </motion.ul>
  );
}
