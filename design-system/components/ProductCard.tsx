"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, type LucideIcon } from "lucide-react";
import { Price, SavingsBadge } from "./Price";
import { ProductImage } from "./ProductImage";
import { QuantityStepper } from "./QuantityStepper";
import { SpeedBurst, useRises } from "./Motion";
import { cn, ease } from "./utils";

export type ProductCardData = { id: string; name: string; unit: string; price: number; from?: number; unitPrice?: string; icon: LucideIcon; image?: string };

/** Card de produto: abre o detalhe; adiciona e ajusta a quantidade sem sair da lista. */
export function ProductCard({
  product,
  quantity,
  onAdd,
  onQuantity,
  onOpen,
  layout = "grid",
}: {
  product: ProductCardData;
  quantity: number;
  onAdd: () => void;
  onQuantity: (q: number) => void;
  onOpen: () => void;
  layout?: "grid" | "rail";
}) {
  const p = product;
  const rises = useRises(quantity);
  return (
    <article className={cn("relative flex flex-col", layout === "rail" ? "w-[148px] shrink-0" : "min-w-0")}>
      <div className="relative">
        <motion.button whileTap={{ scale: 0.96 }} type="button" onClick={onOpen} className="block w-full rounded-md" aria-label={`Ver ${p.name}`}>
          <ProductImage icon={p.icon} name={p.name} src={p.image} iconSize={layout === "rail" ? 36 : 44} />
        </motion.button>
        {p.from && (
          <motion.span className="pointer-events-none absolute left-2 top-2" initial={{ scale: 0.5, rotate: -10 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.15 }}>
            <SavingsBadge from={p.from} value={p.price} />
          </motion.span>
        )}
        <div className="absolute bottom-2 right-2">
          <SpeedBurst trigger={rises} radius={40} count={8} className="left-[calc(100%-22px)]" />
          <AnimatePresence mode="popLayout" initial={false}>
            {quantity > 0 ? (
              <motion.div key="s" initial={{ opacity: 0, scale: 0.6, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.2, ease }}>
                <QuantityStepper value={quantity} onChange={onQuantity} size="sm" tone="brand" itemName={p.name} className="shadow-2" />
              </motion.div>
            ) : (
              <motion.button
                key="a"
                type="button"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                whileTap={{ scale: 0.88 }}
                transition={{ duration: 0.2, ease }}
                onClick={onAdd}
                aria-label={`Adicionar ${p.name} ao carrinho`}
                className="flex size-11 items-center justify-center rounded-pill bg-brand-red text-text-on-brand shadow-2 active:bg-brand-wine"
              >
                <Plus className="size-6" strokeWidth={2.6} aria-hidden />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
      <button type="button" onClick={onOpen} className="mt-2 flex flex-1 flex-col text-left" tabIndex={-1} aria-hidden>
        <Price value={p.price} from={p.from} size="sm" />
        <span className="mt-1 line-clamp-2 text-callout text-text-primary">{p.name}</span>
        <span className="mt-0.5 text-caption text-text-secondary">
          {p.unit}
          {p.unitPrice && ` · ${p.unitPrice}`}
        </span>
      </button>
    </article>
  );
}
