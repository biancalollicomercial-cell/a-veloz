"use client";
import { motion, useReducedMotion } from "framer-motion";
import { House, Store } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Mascot } from "./Brand";
import { cn } from "./utils";

/**
 * Guepardo de moto: a pose oficial "entrega" montada numa motinha desenhada nas cores da marca.
 * Composição provisória até existir uma ilustração oficial do guepardo pilotando.
 */
export function MotoRider({ size = 76, moving = true, flip = false }: { size?: number; moving?: boolean; flip?: boolean }) {
  const reduce = useReducedMotion();
  const go = moving && !reduce;
  return (
    <div className="relative" style={{ width: size, height: size, transform: flip ? "scaleX(-1)" : undefined }}>
      {/* rastro de velocidade */}
      {go && (
        <span className="absolute left-[-14px] top-[52%] flex flex-col gap-[3px]" aria-hidden>
          {[14, 10, 6].map((w, i) => (
            <motion.span key={i} className="ml-auto h-[3px] rounded-pill bg-brand-yellow" style={{ width: w }} animate={{ x: [0, -5, 0], opacity: [1, 0.35, 1] }} transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.08 }} />
          ))}
        </span>
      )}
      <motion.div className="absolute inset-0" animate={go ? { y: [0, -1.5, 0], rotate: [0, -1, 0] } : undefined} transition={{ duration: 0.36, repeat: Infinity }}>
        {/* guepardo: só o tronco aparece, as pernas ficam atrás da moto */}
        <div className="absolute overflow-hidden" style={{ left: size * 0.16, top: -size * 0.08, width: size * 0.62, height: size * 0.62 }}>
          <Mascot pose="entrega" size={size * 0.7} className="max-w-none" />
        </div>
        <svg viewBox="0 0 80 80" width={size} height={size} className="absolute inset-0" aria-hidden>
          {/* baú de entrega */}
          <rect x="4" y="30" width="22" height="18" rx="3" fill="#D00123" stroke="#171313" strokeWidth="2" />
          <path d="M8 36h14" stroke="#FDB420" strokeWidth="2.5" strokeLinecap="round" />
          {/* corpo da moto */}
          <path d="M12 52 Q14 44 26 44 L44 44 Q48 38 54 34 L60 34 L58 40 Q66 44 68 54 L12 54 Z" fill="#D00123" stroke="#171313" strokeWidth="2" strokeLinejoin="round" />
          <path d="M28 46 H44" stroke="#8E131F" strokeWidth="3" strokeLinecap="round" />
          {/* guidão e farol */}
          <path d="M56 34 L60 22 M56 22 H64" stroke="#171313" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="66" cy="38" r="3" fill="#FDB420" stroke="#171313" strokeWidth="1.5" />
          {/* rodas */}
          {[18, 60].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="60" r="9" fill="#171313" />
              <motion.g style={{ originX: `${cx}px`, originY: "60px" }} animate={go ? { rotate: 360 } : undefined} transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}>
                <circle cx={cx} cy="60" r="4" fill="#FFF0D5" />
                <path d={`M${cx - 4} 60 H${cx + 4}`} stroke="#171313" strokeWidth="1.5" />
              </motion.g>
            </g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}

const ROUTE = "M60 200 H150 V120 H250 V40 H300";
const W = 360;
const H = 240;

/**
 * Mapa ilustrado do bairro (fictício) com a rota da loja até a casa.
 * `progress` de 0 (na loja) a 1 (entregue). Com `live`, o guepardo avança sozinho até `liveTo`.
 */
export function RouteMap({ progress, live = false, liveTo = 0.92, eta, className, label }: { progress: number; live?: boolean; liveTo?: number; eta?: string; className?: string; label: string }) {
  const reduce = useReducedMotion();
  const path = useRef<SVGPathElement>(null);
  const [t, setT] = useState(progress);
  const [pt, setPt] = useState({ x: 60, y: 200, flip: false });

  // avança devagar quando a entrega está a caminho
  useEffect(() => {
    setT(progress);
    if (!live || reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 26000);
      setT(progress + (liveTo - progress) * k);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progress, live, liveTo, reduce]);

  useEffect(() => {
    const el = path.current;
    if (!el) return;
    const len = el.getTotalLength();
    const p = el.getPointAtLength(len * t);
    const q = el.getPointAtLength(Math.min(len, len * t + 2));
    setPt({ x: p.x, y: p.y, flip: q.x < p.x - 0.1 });
  }, [t]);

  const pct = (x: number, y: number) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });

  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-[#F6EEDF] ring-1 ring-inset ring-border-divider", className)} style={{ aspectRatio: `${W} / ${H}` }} role="img" aria-label={label}>
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden>
        {/* parque e lago */}
        <rect x="168" y="138" width="66" height="46" rx="10" fill="#DCEBDD" />
        {[[182, 152], [198, 166], [216, 150], [220, 172], [186, 174]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" fill="#A9CDB1" />
        ))}
        <path d="M270 140 q30 -6 60 8 q10 30 -20 40 q-30 4 -40 -20 z" fill="#DCE8EE" />
        {/* quadras com prédios e casinhas */}
        {[
          [8, 8, 40, 20], [76, 8, 62, 20], [166, 8, 72, 20], [266, 58, 86, 50], [8, 58, 40, 50], [76, 58, 62, 50],
          [166, 58, 72, 50], [8, 138, 40, 50], [76, 138, 62, 50], [8, 218, 40, 18], [166, 212, 72, 24], [266, 212, 86, 24],
        ].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} rx="6" fill="#EFE3CF" />
            <rect x={x + 5} y={y + 4} width={Math.min(14, w / 3)} height={Math.min(12, h - 8)} rx="2" fill={i % 3 === 0 ? "#F3C6CC" : "#FFFFFF"} />
            {w > 40 && <rect x={x + w - 22} y={y + 4} width="16" height={Math.min(14, h - 8)} rx="2" fill="#FFFFFF" />}
          </g>
        ))}
        {/* ruas */}
        <g stroke="#FFFFFF" strokeWidth="16" strokeLinecap="round">
          {[40, 120, 200].map((y) => <path key={y} d={`M0 ${y} H${W}`} />)}
          {[60, 150, 250].map((x) => <path key={x} d={`M${x} 0 V${H}`} />)}
        </g>
        <g stroke="#EADFCB" strokeWidth="1.5" strokeDasharray="6 6">
          {[40, 120, 200].map((y) => <path key={y} d={`M0 ${y} H${W}`} />)}
          {[60, 150, 250].map((x) => <path key={x} d={`M${x} 0 V${H}`} />)}
        </g>
        <text x="74" y="216" fontSize="8" fontWeight="700" fill="#9A8774">Av. dos Ipês</text>
        <text x="160" y="34" fontSize="8" fontWeight="700" fill="#9A8774">R. das Acácias</text>
        {/* rota: o que falta tracejado, o que já foi em vinho */}
        <path d={ROUTE} fill="none" stroke="#D00123" strokeOpacity="0.35" strokeWidth="5" strokeDasharray="2 7" strokeLinecap="round" strokeLinejoin="round" />
        <path ref={path} d={ROUTE} fill="none" stroke="#8E131F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${t} 1`} />
      </svg>

      {/* loja e casa */}
      <span className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(60, 200)}>
        <span className="flex size-9 items-center justify-center rounded-pill bg-brand-wine text-white shadow-2 ring-[3px] ring-white">
          <Store className="size-[18px]" aria-hidden />
        </span>
      </span>
      <span className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(300, 40)}>
        {t < 1 && !reduce && <motion.span aria-hidden className="absolute inset-0 rounded-pill bg-brand-red" animate={{ scale: [1, 2], opacity: [0.35, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
        <span className={cn("relative flex size-9 items-center justify-center rounded-pill text-white shadow-2 ring-[3px] ring-white", t >= 1 ? "bg-status-success" : "bg-brand-red")}>
          <House className="size-[18px]" aria-hidden />
        </span>
      </span>

      {/* guepardo de moto */}
      <div className="absolute -translate-x-1/2 -translate-y-[78%]" style={pct(pt.x, pt.y)}>
        {eta && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-pill bg-brand-graphite px-2.5 py-1 text-[12px] font-extrabold text-white shadow-2">
            {eta}
          </motion.span>
        )}
        <MotoRider size={80} moving={live && t < 1} flip={pt.flip} />
      </div>
    </div>
  );
}
