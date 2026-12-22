"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Mascot, type MascotPose } from "./Brand";
import { Float } from "./Motion";
import { ease } from "./utils";

/** Tela vazia: diz o estado, acalma e mostra a saída. O guepardo entra com um pulo e fica balançando. */
export function EmptyState({ pose, title, children, action }: { pose?: MascotPose; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-8 py-10 text-center">
      {pose && (
        <motion.div initial={{ scale: 0.6, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="mb-4">
          <Float amount={6}>
            <Mascot pose={pose} size={168} />
          </Float>
        </motion.div>
      )}
      <motion.h2 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease, delay: 0.12 }} className="font-display-italic text-[24px] font-extrabold leading-7">{title}</motion.h2>
      {children && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.22 }} className="mt-2 max-w-[30ch] text-body text-text-secondary">{children}</motion.p>}
      {action && <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease, delay: 0.3 }} className="mt-6 w-full max-w-[280px]">{action}</motion.div>}
    </div>
  );
}
