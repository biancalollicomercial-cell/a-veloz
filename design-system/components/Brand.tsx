import { cn } from "./utils";

export type LogoVariant = "principal" | "reversa" | "branca" | "preta";
/** Logo oficial. Escolha pela cor do fundo. Largura mínima de 120 px em tela (manual). */
export function Logo({ variant = "principal", width = 128, className }: { variant?: LogoVariant; width?: number; className?: string }) {
  const w = Math.max(120, width);
  return <img src={`/assets/logo/versao-${variant}.svg`} alt="A Veloz Supermercado" width={w} height={(w * 560) / 1560} className={cn("block", className)} />;
}

export type MascotPose =
  | "apresentando" | "aprovado" | "carrinho" | "cesta-cheia" | "com-a-caixa" | "com-carinho" | "confiante" | "confira-no-app"
  | "dica-do-app" | "entrega" | "espiando" | "estiloso" | "feliz-da-vida" | "guepardo-de-bone-vermelho-fazendo-joinha"
  | "orgulhoso" | "pensativo" | "pode-confiar" | "sacolas";

/** Guepardo oficial. Só em momentos de apoio; nunca em aviso técnico, de segurança ou legal. */
export function Mascot({ pose, size = 160, className }: { pose: MascotPose; size?: number; className?: string }) {
  return <img src={`/assets/mascote/${pose}.webp`} alt="" aria-hidden width={size} height={size} className={cn("pointer-events-none select-none object-contain", className)} style={{ width: size, height: size }} />;
}
