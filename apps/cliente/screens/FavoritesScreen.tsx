"use client";
import { Button, EmptyState, NavBar, plural } from "@ds/components";
import { productById } from "../data";
import { useCliente } from "../store";
import { ProductGrid } from "./shared";

export function FavoritesScreen() {
  const { state, dispatch } = useCliente();
  const items = state.favorites.map(productById);
  return (
    <div className="flex h-full flex-col bg-surface-base pt-[var(--top-inset)]">
      <NavBar title="Favoritos" onBack={() => dispatch({ type: "back" })} />
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 pb-28">
        {items.length ? (
          <>
            <p className="pt-2 text-callout text-text-secondary" aria-live="polite">{plural(items.length, "produto salvo", "produtos salvos")}</p>
            <ProductGrid items={items} className="mt-3 grid grid-cols-2 gap-x-4 gap-y-6" />
          </>
        ) : (
          <EmptyState pose="com-carinho" title="Nenhum favorito ainda." action={<Button block onClick={() => dispatch({ type: "tab", tab: "home" })}>Ver produtos</Button>}>
            Toque no coração de um produto para guardar aqui o que você compra sempre.
          </EmptyState>
        )}
      </div>
    </div>
  );
}
