"use client";
import { CircleAlert } from "lucide-react";
import { forwardRef, useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "./utils";

/** Campo com rótulo sempre visível acima, dica abaixo e erro com ícone. Texto em 17 px (sem zoom no iPhone). */
export const TextField = forwardRef<HTMLInputElement, ComponentProps<"input"> & { label: string; hint?: string; error?: string; trailing?: ReactNode }>(
  function TextField({ label, hint, error, trailing, className, id, ...rest }, ref) {
    const auto = useId();
    const fid = id ?? auto;
    const hintId = `${fid}-hint`;
    const errId = `${fid}-err`;
    return (
      <div className={cn("flex flex-col gap-1", className)}>
        <label htmlFor={fid} className="text-[15px] font-bold">
          {label}
        </label>
        {hint && (
          <p id={hintId} className="text-caption text-text-secondary">
            {hint}
          </p>
        )}
        <div className="flex items-center gap-2">
          <input
            ref={ref}
            id={fid}
            aria-invalid={!!error || undefined}
            aria-describedby={cn(hint && hintId, error && errId) || undefined}
            className={cn(
              "h-12 min-w-0 flex-1 rounded-sm bg-surface-base px-4 text-[17px] outline-none ring-[1.5px] ring-inset transition-shadow placeholder:text-text-secondary focus:ring-2",
              error ? "ring-status-danger focus:ring-status-danger" : "ring-border-field focus:ring-brand-wine",
            )}
            {...rest}
          />
          {trailing}
        </div>
        {error && (
          <p id={errId} className="flex items-start gap-1.5 text-[15px] leading-5 text-text-danger">
            <CircleAlert className="mt-px size-4 shrink-0" aria-hidden />
            {error}
          </p>
        )}
      </div>
    );
  },
);
