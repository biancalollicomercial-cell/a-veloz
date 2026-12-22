"use client";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useId, type ReactNode } from "react";
import { cn, ease } from "./utils";

/**
 * Folha que sobe de baixo. Sempre fechável: pelo X, tocando fora, arrastando para baixo ou com Esc.
 * Fica dentro do app (posição absoluta), não da janela inteira.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
  height = "auto",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  height?: "auto" | "tall";
}) {
  const id = useId();
  const drag = useDragControls();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-[70]">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-brand-graphite"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby={id}
            className={cn(
              "absolute inset-x-0 bottom-0 flex flex-col rounded-t-xl bg-surface-base shadow-3",
              height === "tall" ? "top-[calc(var(--top-inset)-8px)]" : "max-h-[calc(100%-var(--top-inset))]",
            )}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.32, ease }}
            drag="y"
            dragControls={drag}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.8 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 120 || info.velocity.y > 700) onClose();
            }}
          >
            <div className="shrink-0 touch-none cursor-grab pt-2" onPointerDown={(e) => drag.start(e)}>
              <div aria-hidden className="mx-auto h-[5px] w-9 rounded-pill bg-border-divider" />
              <div className="flex items-center gap-2 py-2 pl-4 pr-2">
                <h2 id={id} className="flex-1 text-subtitle">
                  {title}
                </h2>
                <button type="button" onClick={onClose} aria-label="Fechar" className="flex size-11 items-center justify-center rounded-pill active:bg-surface-sunken">
                  <X className="size-6" aria-hidden />
                </button>
              </div>
            </div>
            <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-6">{children}</div>
            {footer && <div className="shrink-0 border-t border-border-divider bg-surface-base px-4 pb-[var(--bottom-inset)] pt-3">{footer}</div>}
          </motion.section>
        </div>
      )}
    </AnimatePresence>
  );
}

/** Diálogo de confirmação. Usado só quando a ação pede uma pausa (sair da conta, cancelar). */
export function Dialog({
  open,
  onClose,
  title,
  children,
  confirmLabel,
  onConfirm,
  cancelLabel = "Cancelar",
  destructive,
  confirmDisabled,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: ReactNode;
  confirmLabel: string;
  onConfirm: () => void;
  cancelLabel?: string;
  destructive?: boolean;
  /** Para diálogos com campo: o botão só libera quando o texto é válido. */
  confirmDisabled?: boolean;
}) {
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center px-8">
          <motion.div aria-hidden className="absolute inset-0 bg-brand-graphite" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby={id}
            className="relative w-full max-w-[320px] rounded-lg bg-surface-base p-5 shadow-2"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2, ease }}
          >
            <h2 id={id} className="text-subtitle">
              {title}
            </h2>
            {children && <div className="mt-2 text-body text-text-secondary">{children}</div>}
            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={onConfirm}
                disabled={confirmDisabled}
                className={cn(
                  "h-[52px] rounded-md text-body-strong disabled:cursor-not-allowed disabled:opacity-45",
                  destructive ? "bg-surface-base text-text-danger ring-[1.5px] ring-inset ring-status-danger active:bg-status-danger-tint" : "bg-brand-red text-text-on-brand active:bg-brand-wine",
                )}
              >
                {confirmLabel}
              </button>
              <button type="button" onClick={onClose} autoFocus={!confirmDisabled} className="h-[52px] rounded-md text-body-strong active:bg-surface-sunken">
                {cancelLabel}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
