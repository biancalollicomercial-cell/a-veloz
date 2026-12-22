"use client";
import { motion } from "framer-motion";
import { LoaderCircle } from "lucide-react";
import { forwardRef, type ComponentProps, type ReactNode } from "react";
import { cn } from "./utils";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "onBrand";
export type ButtonSize = "lg" | "md" | "sm";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-red text-text-on-brand active:bg-brand-wine disabled:bg-[#E9A3AE]",
  secondary: "bg-surface-base text-text-primary ring-[1.5px] ring-inset ring-brand-graphite active:bg-surface-sunken disabled:text-text-secondary disabled:ring-border-field",
  ghost: "bg-transparent text-text-primary underline-offset-4 active:bg-surface-sunken disabled:text-text-secondary",
  onBrand: "bg-transparent text-text-on-brand ring-[1.5px] ring-inset ring-white active:bg-white/10",
  danger: "bg-surface-base text-text-danger ring-[1.5px] ring-inset ring-status-danger active:bg-status-danger-tint",
};
const sizes: Record<ButtonSize, string> = {
  lg: "h-[52px] px-6 text-body-strong rounded-md gap-2",
  md: "h-11 px-5 text-body-strong rounded-md gap-2",
  sm: "h-9 px-4 text-[15px] font-bold rounded-sm gap-1.5 relative after:absolute after:-inset-1 after:content-['']",
};

type Props = Omit<ComponentProps<"button">, "ref" | "children"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  loadingLabel?: string;
  icon?: ReactNode;
  trailing?: ReactNode;
  block?: boolean;
  children: ReactNode;
};

/**
 * Botão. Quatro tipos (principal, secundário, discreto, perigo) e três tamanhos.
 * Carregando: mostra o rótulo de progresso no próprio botão e não aceita outro toque.
 */
export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", loading, loadingLabel, icon, trailing, block, className, children, disabled, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      whileTap={disabled || loading ? undefined : { scale: 0.97 }}
      transition={{ duration: 0.12 }}
      className={cn(
        "inline-flex select-none items-center justify-center whitespace-nowrap transition-colors duration-150 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        block && "w-full",
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...(rest as object)}
    >
      {loading ? <LoaderCircle className="size-5 animate-spin" aria-hidden /> : icon}
      <span className="min-w-0 truncate">{loading ? loadingLabel ?? children : children}</span>
      {!loading && trailing}
    </motion.button>
  );
});

/** Botão só com ícone: área de toque de 44, nome obrigatório para leitor de tela. */
export function IconButton({
  label,
  children,
  className,
  tone = "plain",
  ...rest
}: Omit<ComponentProps<"button">, "ref"> & { label: string; tone?: "plain" | "onImage" | "onBrand" }) {
  const tones = {
    plain: "text-text-primary active:bg-surface-sunken",
    onImage: "bg-surface-base/95 text-text-primary shadow-1 active:bg-surface-sunken",
    onBrand: "text-text-on-brand active:bg-brand-wine",
  };
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      aria-label={label}
      title={label}
      className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-pill transition-colors", tones[tone], className)}
      {...(rest as object)}
    >
      {children}
    </motion.button>
  );
}
