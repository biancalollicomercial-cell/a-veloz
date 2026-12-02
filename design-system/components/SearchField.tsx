"use client";
import { Search, X } from "lucide-react";
import { forwardRef, type ComponentProps } from "react";
import { cn } from "./utils";

/** Campo de busca: 48 px, texto em 17 px, botão de limpar com área de 44. */
export const SearchField = forwardRef<HTMLInputElement, Omit<ComponentProps<"input">, "type"> & { onClear?: () => void; label?: string }>(
  function SearchField({ value, onClear, className, label = "Buscar produtos", ...rest }, ref) {
    const has = typeof value === "string" && value.length > 0;
    return (
      <div className={cn("relative flex h-12 items-center rounded-md bg-surface-base shadow-1", className)}>
        <Search className="pointer-events-none absolute left-4 size-5 text-text-secondary" aria-hidden />
        <input
          ref={ref}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          aria-label={label}
          value={value}
          className="h-full w-full rounded-md bg-transparent pl-12 pr-12 text-[17px] text-text-primary outline-none placeholder:text-text-secondary focus-visible:ring-2 focus-visible:ring-brand-wine [&::-webkit-search-cancel-button]:hidden"
          {...rest}
        />
        {has && (
          <button type="button" onClick={onClear} aria-label="Limpar busca" className="absolute right-0.5 flex size-11 items-center justify-center rounded-pill text-text-secondary active:bg-surface-sunken">
            <X className="size-5" aria-hidden />
          </button>
        )}
      </div>
    );
  },
);
