"use client";
import type { ReactNode } from "react";
import { Mascot, Skeleton, formatBRL, type MascotPose } from "@ds/components";

export const money = formatBRL;
export const num = (n: number) => n.toLocaleString("pt-BR");

/** Vazio de painel: guepardo pequeno, título e a próxima ação. */
export function Empty({ pose = "pensativo", title, children, action }: { pose?: MascotPose; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <Mascot pose={pose} size={120} />
      <h2 className="mt-3 font-display-italic text-[22px] font-black">{title}</h2>
      {children && <p className="mt-1 max-w-[48ch] text-[15px] text-text-secondary">{children}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

/** Linhas de carregamento com o mesmo desenho da tabela (sem pulo quando os dados chegam). */
export function SkeletonRows({ cols, rows = 6 }: { cols: number; rows?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} aria-hidden>
          {Array.from({ length: cols }).map((__, j) => (
            <td key={j}>
              <Skeleton className="h-4 w-full max-w-[140px]" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

/** Minutos entre dois horários "hh:mm" (o relógio do protótipo está parado em 12:10). */
export const NOW = "12:10";
export function minutesUntil(hhmm: string, from = NOW) {
  const m = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return m(hhmm) - m(from);
}
