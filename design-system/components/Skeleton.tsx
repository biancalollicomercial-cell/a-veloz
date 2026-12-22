import { cn } from "./utils";
/** Esqueleto: o desenho do que vai chegar. Pulsa devagar; parado com "reduzir movimento". */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-sm bg-[#F1E8D8] motion-reduce:animate-none", className)} />;
}
