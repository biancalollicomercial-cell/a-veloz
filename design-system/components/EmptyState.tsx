import type { ReactNode } from "react";
import { Mascot, type MascotPose } from "./Brand";

/** Tela vazia: diz o estado, acalma e mostra a saída. */
export function EmptyState({ pose, title, children, action }: { pose?: MascotPose; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-8 py-10 text-center">
      {pose && <Mascot pose={pose} size={168} className="mb-4" />}
      <h2 className="font-display-italic text-[24px] font-extrabold leading-7">{title}</h2>
      {children && <p className="mt-2 max-w-[30ch] text-body text-text-secondary">{children}</p>}
      {action && <div className="mt-6 w-full max-w-[280px]">{action}</div>}
    </div>
  );
}
