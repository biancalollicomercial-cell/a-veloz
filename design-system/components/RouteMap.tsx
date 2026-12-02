"use client";
import { animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Check, House, LocateOff, Store } from "lucide-react";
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
    <motion.div className="relative" style={{ width: size, height: size }} animate={{ scaleX: flip ? -1 : 1 }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}>
      {/* rastro de velocidade, atrás do baú */}
      {go && (
        <span className="absolute left-[-16px] top-[50%] flex flex-col gap-[3px]" aria-hidden>
          {[16, 11, 7].map((w, i) => (
            <motion.span key={i} className="ml-auto h-[3px] rounded-pill bg-brand-yellow" style={{ width: w }} animate={{ x: [0, -7], opacity: [1, 0] }} transition={{ duration: 0.7, repeat: Infinity, ease: "easeOut", delay: i * 0.14 }} />
          ))}
        </span>
      )}
      <motion.div className="absolute inset-0" animate={go ? { y: [0, -1.6], rotate: [0, -1.2] } : { y: 0, rotate: 0 }} transition={go ? { duration: 0.6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } : { duration: 0.3 }}>
        {/* guepardo: a pose oficial anda para a esquerda, então é espelhada para olhar para o guidão. Só o tronco aparece. */}
        <div className="absolute overflow-hidden" style={{ left: size * 0.2, top: -size * 0.1, width: size * 0.62, height: size * 0.64 }}>
          <div style={{ transform: "scaleX(-1)", width: size * 0.7, marginLeft: -size * 0.08 }}>
            <Mascot pose="entrega" size={size * 0.7} className="max-w-none" />
          </div>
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
              <motion.g style={{ originX: `${cx}px`, originY: "60px" }} animate={go ? { rotate: 360 } : undefined} transition={{ duration: 0.45, repeat: Infinity, ease: "linear" }}>
                <circle cx={cx} cy="60" r="4" fill="#FFF0D5" />
                <path d={`M${cx - 4} 60 H${cx + 4}`} stroke="#171313" strokeWidth="1.5" />
              </motion.g>
            </g>
          ))}
        </svg>
      </motion.div>
    </motion.div>
  );
}

/** Rota com cantos arredondados, para a moto fazer a curva em vez de virar no seco. */
const ROUTE = "M60 200 H136 Q150 200 150 186 V134 Q150 120 164 120 H236 Q250 120 250 106 V54 Q250 40 264 40 H300";
const W = 360;
const H = 240;

/**
 * Mapa ilustrado do bairro (fictício) com a rota da loja até a casa.
 * `progress` de 0 (na loja) a 1 (entregue). Com `live`, o guepardo avança sozinho até `liveTo`.
 * O movimento roda fora do React (valores de movimento), então a tela não é redesenhada a cada quadro.
 */
export type MapStop = { t: number; n: number; state: "feita" | "proxima" | "falta" };

/**
 * `stops`: paradas numeradas ao longo da rota (app do entregador); sem elas, o fim da rota é a casa do cliente.
 * `noLocation`: sem GPS, a posição atual some e o mapa avisa.
 */
export function RouteMap({
  progress, live = false, liveTo = 0.92, liveSeconds = 26, eta, className, label, stops, riderSize = 80, noLocation = false,
}: {
  progress: number; live?: boolean; liveTo?: number; liveSeconds?: number; eta?: string; className?: string; label: string;
  stops?: MapStop[]; riderSize?: number; noLocation?: boolean;
}) {
  const reduce = useReducedMotion();
  const path = useRef<SVGPathElement>(null);
  const t = useMotionValue(progress);
  const x = useMotionValue(60);
  const y = useMotionValue(200);
  const leanRaw = useMotionValue(0);
  const lean = useSpring(leanRaw, { stiffness: 120, damping: 18 });
  const [flip, setFlip] = useState(false);
  const left = useTransform(x, (v) => `${(v / W) * 100}%`);
  const top = useTransform(y, (v) => `${(v / H) * 100}%`);
  const dash = useTransform(t, (v) => `${v} 1`);

  const place = (v: number) => {
    const el = path.current;
    if (!el) return;
    const len = el.getTotalLength();
    const p = el.getPointAtLength(len * v);
    const q = el.getPointAtLength(Math.min(len, len * v + 3));
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const d = Math.hypot(dx, dy) || 1;
    x.set(p.x);
    y.set(p.y);
    // subindo no mapa: empina um pouco; descendo: abaixa o bico
    leanRaw.set((dy / d) * 10);
    if (Math.abs(dx) > 0.2) setFlip(dx < 0);
  };
  useMotionValueEvent(t, "change", place);

  // avança devagar e sem solavancos quando a entrega está a caminho
  useEffect(() => {
    t.set(progress);
    place(progress);
    if (!live || reduce) return;
    const ctrl = animate(t, liveTo, { duration: liveSeconds, ease: "linear" });
    return () => ctrl.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, live, liveTo, liveSeconds, reduce]);

  const [pins, setPins] = useState<Array<MapStop & { x: number; y: number }>>([]);
  const stopsKey = stops?.map((p) => `${p.t}${p.state}`).join() ?? "";
  useEffect(() => {
    const el = path.current;
    if (!el || !stops) return setPins([]);
    const len = el.getTotalLength();
    setPins(stops.map((p) => ({ ...p, ...(({ x, y }) => ({ x, y }))(el.getPointAtLength(len * p.t)) })));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stopsKey]);

  const done = progress >= 1;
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
        <motion.path ref={path} d={ROUTE} fill="none" stroke="#8E131F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} style={{ strokeDasharray: dash }} />
      </svg>

      {/* loja e casa */}
      <span className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(60, 200)}>
        <span className="flex size-9 items-center justify-center rounded-pill bg-brand-wine text-white shadow-2 ring-[3px] ring-white">
          <Store className="size-[18px]" aria-hidden />
        </span>
      </span>
      {stops ? (
        pins.map((p) => (
          <span key={p.n} className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(p.x, p.y)}>
            {p.state === "proxima" && !reduce && <motion.span aria-hidden className="absolute inset-0 rounded-pill bg-brand-red" animate={{ scale: [1, 2.1], opacity: [0.4, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
            <span
              className={cn(
                "relative flex items-center justify-center rounded-pill font-display-italic font-black shadow-2 ring-[3px] ring-white",
                p.state === "proxima" ? "size-9 bg-brand-red text-[17px] text-white" : p.state === "feita" ? "size-7 bg-status-success text-white" : "size-8 bg-brand-graphite text-[15px] text-white",
              )}
            >
              {p.state === "feita" ? <Check className="size-4" strokeWidth={3} aria-hidden /> : p.n}
            </span>
          </span>
        ))
      ) : (
        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={pct(300, 40)}>
          {!done && !reduce && <motion.span aria-hidden className="absolute inset-0 rounded-pill bg-brand-red" animate={{ scale: [1, 2], opacity: [0.35, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />}
          <span className={cn("relative flex size-9 items-center justify-center rounded-pill text-white shadow-2 ring-[3px] ring-white", done ? "bg-status-success" : "bg-brand-red")}>
            <House className="size-[18px]" aria-hidden />
          </span>
        </span>
      )}

      {noLocation && (
        <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-pill bg-brand-graphite/90 px-3 py-2 text-[15px] font-bold text-white">
          <LocateOff className="size-5 shrink-0 text-brand-yellow" aria-hidden />
          Sem sua localização agora
        </span>
      )}

      {/* guepardo de moto */}
      <motion.div className={cn("absolute", noLocation && "hidden")} style={{ left, top, x: "-50%", y: "-78%", rotate: lean, transformOrigin: "50% 90%" }}>
        {eta && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-pill bg-brand-graphite px-2.5 py-1 text-[12px] font-extrabold text-white shadow-2">
            {eta}
          </motion.span>
        )}
        <MotoRider size={riderSize} moving={live && !done} flip={flip} />
      </motion.div>
    </div>
  );
}
