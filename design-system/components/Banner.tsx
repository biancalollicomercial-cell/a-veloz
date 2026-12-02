import { CircleAlert, CircleCheck, Info, WifiOff, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "./utils";

type Tone = "info" | "success" | "warning" | "danger" | "offline";
const tones: Record<Tone, { box: string; icon: LucideIcon; iconClass: string }> = {
  info: { box: "bg-surface-sunken", icon: Info, iconClass: "text-text-primary" },
  success: { box: "bg-status-success-tint", icon: CircleCheck, iconClass: "text-status-success" },
  warning: { box: "bg-status-warning-tint", icon: CircleAlert, iconClass: "text-brand-earth" },
  danger: { box: "bg-status-danger-tint", icon: CircleAlert, iconClass: "text-status-danger" },
  offline: { box: "bg-status-warning-tint", icon: WifiOff, iconClass: "text-brand-earth" },
};

/** Aviso na página. Sempre ícone + texto; a cor nunca é a única pista. */
export function Banner({ tone = "info", title, children, action, className }: { tone?: Tone; title?: string; children?: ReactNode; action?: ReactNode; className?: string }) {
  const t = tones[tone];
  const Icon = t.icon;
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cn("flex gap-3 rounded-md p-4", t.box, className)}>
      <Icon className={cn("mt-0.5 size-5 shrink-0", t.iconClass)} aria-hidden />
      <div className="min-w-0 flex-1 text-[15px] leading-[21px]">
        {title && <p className="font-extrabold">{title}</p>}
        {children && <div className="text-text-primary">{children}</div>}
        {action && <div className="mt-2">{action}</div>}
      </div>
    </div>
  );
}
