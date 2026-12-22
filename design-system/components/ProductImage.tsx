import type { LucideIcon } from "lucide-react";
import { cn } from "./utils";

/**
 * Espaço reservado honesto para a foto do produto (as fotos chegam depois).
 * Mantém a proporção 1:1 e mostra o ícone da categoria, sem fingir uma foto.
 */
export function ProductImage({ icon: Icon, name, src, className, iconSize = 40 }: { icon: LucideIcon; name: string; src?: string; className?: string; iconSize?: number }) {
  if (src) return <img src={src} alt={name} className={cn("aspect-square w-full rounded-md object-cover", className)} />;
  return (
    <div
      role="img"
      aria-label={`${name}. Foto em breve.`}
      className={cn("flex aspect-square w-full items-center justify-center rounded-md bg-surface-brand", className)}
    >
      <Icon size={iconSize} strokeWidth={1.5} className="text-brand-earth/45" aria-hidden />
    </div>
  );
}
