import { SpeedStripes } from "./SpeedStripes";
import { cn, formatBRL } from "./utils";

type Size = "sm" | "md" | "lg";
const sizes: Record<Size, string> = {
  sm: "text-[20px] leading-6",
  md: "text-[22px] leading-6",
  lg: "text-[40px] leading-[40px]",
};

/** Preço "De / por". O preço atual em Exo 2 Black Itálico, como no encarte do manual. */
export function Price({
  value,
  from,
  size = "md",
  stripes = false,
  className,
}: {
  value: number;
  from?: number;
  size?: Size;
  stripes?: boolean;
  className?: string;
}) {
  const hasDiscount = from !== undefined && from > value;
  return (
    <div className={cn("flex flex-col", className)}>
      {hasDiscount && (
        <span className="text-caption text-text-secondary">
          <span className="sr-only">Preço anterior: </span>
          <s>{formatBRL(from!)}</s>
        </span>
      )}
      <span className="flex items-end gap-2">
        <span className={cn("font-display-italic font-black tracking-[-0.01em] text-text-primary", sizes[size])}>
          {hasDiscount && <span className="sr-only">Preço atual: </span>}
          {formatBRL(value)}
        </span>
        {stripes && <SpeedStripes size={size === "lg" ? 34 : 20} className={size === "lg" ? "mb-2" : "mb-1"} />}
      </span>
    </div>
  );
}

/** Selo de economia: amarelo com texto grafite (10,3:1). Nunca texto amarelo. */
export function SavingsBadge({ from, value, variant = "percent", className }: { from: number; value: number; variant?: "percent" | "amount"; className?: string }) {
  const pct = Math.round(((from - value) / from) * 100);
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-sm bg-brand-yellow px-2 text-support uppercase text-brand-graphite",
        className,
      )}
    >
      {variant === "percent" ? `−${pct}%` : `Economize ${formatBRL(from - value)}`}
    </span>
  );
}
