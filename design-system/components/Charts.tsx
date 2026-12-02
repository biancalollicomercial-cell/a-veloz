"use client";
/**
 * Gráficos do painel. Regras: uma série = uma cor; destaque um ponto e deixe o resto em cinza quente;
 * grade fina e sólida; dica ao passar o mouse ou focar com o teclado; sempre há a tabela com os mesmos números.
 */
import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState, type ReactNode } from "react";
import { cn, ease } from "./utils";

const C = { mark: "#8E131F", muted: "#D9C9B4", grid: "#EADFCB", text: "#65513F" };

function niceMax(v: number) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

/** Alterna entre gráfico e tabela. A tabela é o caminho sem mouse para todos os números. */
export function ChartFrame({ title, subtitle, table, children, className, action }: { title: string; subtitle?: string; table: ReactNode; children: ReactNode; className?: string; action?: ReactNode }) {
  const [asTable, setAsTable] = useState(false);
  return (
    <section className={cn("rounded-lg bg-surface-base ring-1 ring-inset ring-border-divider", className)} aria-label={title}>
      <header className="flex flex-wrap items-start justify-between gap-3 px-5 pt-4">
        <div>
          <h2 className="text-[16px] font-extrabold">{title}</h2>
          {subtitle && <p className="text-[13px] text-text-secondary">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {action}
          <button type="button" onClick={() => setAsTable((t) => !t)} aria-pressed={asTable} className="h-8 rounded-sm px-2.5 text-[13px] font-bold underline underline-offset-4 hover:bg-surface-sunken">
            {asTable ? "Ver gráfico" : "Ver tabela"}
          </button>
        </div>
      </header>
      <div className="px-5 pb-4 pt-3">{asTable ? <div className="max-h-[320px] overflow-y-auto">{table}</div> : children}</div>
    </section>
  );
}

export function MiniTable({ rows, head }: { rows: Array<[string, string]>; head: [string, string] }) {
  return (
    <table className="w-full text-[14px]">
      <thead>
        <tr className="text-left text-[13px] text-text-secondary">
          <th scope="col" className="py-1.5 font-bold">{head[0]}</th>
          <th scope="col" className="py-1.5 text-right font-bold">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([a, b], i) => (
          <tr key={i} className="border-t border-border-divider">
            <td className="py-1.5">{a}</td>
            <td className="py-1.5 text-right tabular-nums">{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Colunas no tempo (uma série). `highlight` marca o ponto da história (ex.: hoje); o resto fica em cinza quente. */
export function ColumnChart({
  data, format, axisFormat, highlight, height = 220, label,
}: {
  data: Array<{ label: string; short: string; value: number }>; format: (v: number) => string; axisFormat?: (v: number) => string; highlight?: number; height?: number; label: string;
}) {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = height, L = 64, B = 26, T = 22;
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((k) => k * max);
  const band = (W - L) / data.length;
  const bw = Math.min(24, band * 0.6);
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const hi = highlight ?? data.length - 1;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={label}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W} y1={y(t)} y2={y(t)} stroke={C.grid} strokeWidth={1} />
            <text x={L - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill={C.text}>{(axisFormat ?? format)(t)}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const x = L + band * i + (band - bw) / 2;
          const h = H - B - y(d.value);
          const on = i === hi || i === hover;
          return (
            <g key={d.label}>
              <motion.path
                d={`M${x} ${H - B} V${y(d.value) + 4} Q${x} ${y(d.value)} ${x + 4} ${y(d.value)} H${x + bw - 4} Q${x + bw} ${y(d.value)} ${x + bw} ${y(d.value) + 4} V${H - B} Z`}
                fill={on ? C.mark : C.muted}
                initial={reduce ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                style={{ originY: 1, transformBox: "fill-box" }}
                transition={{ duration: 0.5, ease, delay: i * 0.025 }}
              />
              {i === hi && h > 0 && (
                <text x={i >= data.length - 2 ? x + bw : i <= 1 ? x : x + bw / 2} y={y(d.value) - 6} textAnchor={i >= data.length - 2 ? "end" : i <= 1 ? "start" : "middle"} fontSize="12" fontWeight="800" fill="#171313">{format(d.value)}</text>
              )}
              <text x={x + bw / 2} y={H - 8} textAnchor="middle" fontSize="11" fill={C.text} fontWeight={i === hi ? 800 : 400}>{d.short}</text>
              {/* área de toque maior que a barra */}
              <rect
                x={L + band * i}
                y={T}
                width={band}
                height={H - T - B}
                fill="transparent"
                tabIndex={0}
                aria-label={`${d.label}: ${format(d.value)}`}
                onPointerEnter={() => setHover(i)}
                onPointerLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                className="cursor-default outline-none focus-visible:fill-[#8E131F14]"
              />
            </g>
          );
        })}
      </svg>
      {hover !== null && (
        <div
          role="status"
          className="pointer-events-none absolute -translate-x-1/2 rounded-sm bg-brand-graphite px-2.5 py-1.5 text-white shadow-2"
          style={{ left: `${((L + band * hover + band / 2) / W) * 100}%`, top: 0 }}
        >
          <p className="text-[14px] font-extrabold tabular-nums">{format(data[hover].value)}</p>
          <p className="text-[12px] text-white/80">{data[hover].label}</p>
        </div>
      )}
    </div>
  );
}

/** Barras horizontais ordenadas (ranking). Uma cor; valor na ponta. */
export function BarList({ data, format, label, max: forced }: { data: Array<{ label: string; value: number; detail?: string }>; format: (v: number) => string; label: string; max?: number }) {
  const reduce = useReducedMotion();
  const max = forced ?? Math.max(...data.map((d) => d.value), 1);
  return (
    <ul aria-label={label} className="flex flex-col gap-2.5">
      {data.map((d, i) => (
        <li key={d.label} className="flex flex-col gap-1">
          <span className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate text-[14px] font-bold" title={d.label}>
              {d.label}
              {d.detail && <span className="ml-2 text-[12px] font-normal text-text-secondary">{d.detail}</span>}
            </span>
            <span className="shrink-0 text-right text-[13px] font-bold tabular-nums">{format(d.value)}</span>
          </span>
          <span className="block h-3 rounded-r-[4px] bg-[#F3ECE0]">
            <motion.span
              className="block h-3 rounded-r-[4px]"
              style={{ background: i === 0 ? C.mark : "#B5545E" }}
              initial={reduce ? false : { width: 0 }}
              animate={{ width: `${Math.max(2, (d.value / max) * 100)}%` }}
              transition={{ duration: 0.6, ease, delay: i * 0.05 }}
            />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Mapa de calor (dia × hora), uma cor do claro ao escuro, com legenda da escala. */
export function Heatmap({ rows, cols, values, format, label }: { rows: string[]; cols: string[]; values: number[][]; format: (v: number) => string; label: string }) {
  const [hover, setHover] = useState<[number, number] | null>(null);
  const max = useMemo(() => Math.max(...values.flat(), 1), [values]);
  const steps = [0.08, 0.22, 0.4, 0.62, 0.85];
  const op = (v: number) => steps[Math.min(steps.length - 1, Math.floor((v / max) * steps.length * 0.999))];
  return (
    <div>
      <div className="overflow-x-auto">
        <table className="border-separate border-spacing-[2px] text-[12px]" aria-label={label}>
          <thead>
            <tr>
              <th />
              {cols.map((c) => (
                <th key={c} scope="col" className="px-0.5 pb-1 text-center font-bold text-text-secondary">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r}>
                <th scope="row" className="pr-2 text-left font-bold text-text-secondary">{r}</th>
                {cols.map((c, j) => {
                  const v = values[i][j];
                  const on = hover?.[0] === i && hover?.[1] === j;
                  return (
                    <td key={c} className="p-0">
                      <button
                        type="button"
                        aria-label={`${r}, ${c}: ${format(v)}`}
                        onPointerEnter={() => setHover([i, j])}
                        onPointerLeave={() => setHover(null)}
                        onFocus={() => setHover([i, j])}
                        onBlur={() => setHover(null)}
                        className={cn("block h-7 w-9 rounded-[4px] outline-none", on && "ring-2 ring-brand-graphite")}
                        style={{ background: `rgba(142,19,31,${op(v)})` }}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[13px]">
        <span className="flex items-center gap-1.5 text-text-secondary">
          Menos
          {steps.map((s) => (
            <span key={s} className="h-3 w-5 rounded-[3px]" style={{ background: `rgba(142,19,31,${s})` }} />
          ))}
          Mais
        </span>
        <span aria-live="polite" className="min-h-5 font-bold tabular-nums">
          {hover ? `${rows[hover[0]]}, ${cols[hover[1]]}: ${format(values[hover[0]][hover[1]])}` : "Passe o mouse num quadrado para ver o número"}
        </span>
      </div>
    </div>
  );
}
