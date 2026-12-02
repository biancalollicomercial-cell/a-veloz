"use client";
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { cn, ease } from "./utils";

type Toast = { id: number; message: string; actionLabel?: string; onAction?: () => void; duration?: number };
const Ctx = createContext<(t: Omit<Toast, "id">) => void>(() => {});
export const useToast = () => useContext(Ctx);

/** Aviso curto que confirma o que mudou. Fica acima da barra de abas, com ação opcional ("Desfazer", "Ver carrinho"). */
export function ToastProvider({ children, bottomOffset = 96, className }: { children: ReactNode; bottomOffset?: number; className?: string }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = useCallback((t: Omit<Toast, "id">) => {
    if (timer.current) clearTimeout(timer.current);
    const next = { ...t, id: Date.now() };
    setToast(next);
    timer.current = setTimeout(() => setToast(null), t.duration ?? 4000);
  }, []);
  return (
    <Ctx.Provider value={show}>
      {children}
      <div className={cn("pointer-events-none absolute inset-x-4 z-[75]", className)} style={{ bottom: bottomOffset }} aria-live="polite">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ y: 24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.24, ease }}
              className="pointer-events-auto flex min-h-14 items-center gap-3 rounded-md bg-brand-graphite py-2 pl-4 pr-2 text-[15px] leading-5 text-text-on-brand shadow-2"
            >
              <CircleCheck className="size-5 shrink-0 text-brand-yellow" aria-hidden />
              <span className="flex-1">{toast.message}</span>
              {toast.actionLabel && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    setToast(null);
                  }}
                  className="h-11 shrink-0 rounded-sm px-3 font-extrabold text-brand-yellow active:bg-white/10"
                >
                  {toast.actionLabel}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  );
}
