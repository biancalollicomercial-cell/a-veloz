"use client";
import { motion } from "framer-motion";
import { Copy, RefreshCw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Banner, Button, Float, Mascot, Sheet, SpeedBurst, SpeedStripes, StatusBadge, ease, formatBRL, useToast } from "@ds/components";
import { orderTotals } from "../data";
import { useCliente } from "../store";

/** QR desenhado a partir do número do pedido. É fictício: não paga nada. */
export function FakeQr({ seed, size = 184 }: { seed: string; size?: number }) {
  const n = 25;
  const cells = useMemo(() => {
    let x = Number(seed) * 9301 + 49297;
    const out: boolean[] = [];
    for (let i = 0; i < n * n; i++) {
      x = (x * 9301 + 49297) % 233280;
      out.push(x / 233280 > 0.52);
    }
    return out;
  }, [seed]);
  const finder = (r: number, c: number) => {
    const inBox = (r0: number, c0: number) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
    for (const [r0, c0] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
      if (inBox(r0, c0)) {
        const rr = r - r0, cc = c - c0;
        return rr === 0 || rr === 6 || cc === 0 || cc === 6 || (rr >= 2 && rr <= 4 && cc >= 2 && cc <= 4) ? 1 : 0;
      }
      if (r >= r0 - 1 && r <= r0 + 7 && c >= c0 - 1 && c <= c0 + 7) return 0;
    }
    return -1;
  };
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} width={size} height={size} role="img" aria-label="QR Code do Pix (fictício, só para o protótipo)" className="rounded-sm bg-white">
      {cells.map((on, i) => {
        const r = Math.floor(i / n), c = i % n;
        const f = finder(r, c);
        return (f === 1 || (f === -1 && on)) ? <rect key={i} x={c} y={r} width={1.02} height={1.02} fill="#171313" /> : null;
      })}
    </svg>
  );
}

function useCountdown(active: boolean, from: number) {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    if (!active) return;
    setLeft(from);
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [active, from]);
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
}

export function ConfirmationSheet() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const open = state.sheet === "confirmacao";
  const order = state.orders.find((o) => o.id === state.lastOrder);
  const pixView = state.pixView;
  const isPix = order?.payment === "pix";
  const waiting = open && isPix && pixView === "aguardando";
  const clock = useCountdown(waiting, 30 * 60);
  const code = `00020126580014BR.GOV.BCB.PIX0136aveloz-prototipo-${order?.id ?? "0000"}5204000053039865802BR5913AVELOZ TESTE6009SAO PAULO62070503***6304A1B2`;

  // “Atualiza sozinho”: no protótipo, o banco confirma depois de alguns segundos.
  useEffect(() => {
    if (!waiting || !order) return;
    const id = setTimeout(() => {
      dispatch({ type: "pixView", value: "pago" });
      dispatch({ type: "order", id: order.id, patch: { status: "pago", times: ["agora"] } });
    }, 14000);
    return () => clearTimeout(id);
  }, [waiting, order, dispatch]);

  if (!order) return null;
  const { total } = orderTotals(order);
  const paid = !isPix || pixView === "pago";
  const track = () => {
    dispatch({ type: "tab", tab: "pedidos" });
    dispatch({ type: "push", entry: { kind: "pedido", id: order.id } });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {}
    toast({ message: "Código Pix copiado. Cole no app do seu banco.", duration: 2600 });
  };

  return (
    <Sheet
      open={open}
      onClose={() => dispatch({ type: "sheet", sheet: null })}
      title={paid ? "Pedido confirmado" : "Pague com Pix"}
      height="tall"
      footer={
        <Button size="lg" block variant={paid ? "primary" : "secondary"} onClick={track}>
          Acompanhar pedido
        </Button>
      }
    >
      <div className="flex items-center justify-between gap-3 rounded-md bg-surface-sunken px-4 py-3">
        <div>
          <p className="text-[15px] font-extrabold">Pedido nº {order.id}</p>
          <p className="text-caption text-text-secondary">Total {formatBRL(total)}</p>
        </div>
        <StatusBadge status={paid && order.status === "aguardando" ? "pago" : order.status} />
      </div>

      {paid ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, ease }} className="flex flex-col items-center pt-6 text-center">
          <motion.div className="relative" initial={{ scale: 0.3, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 12 }}>
            <Float amount={5}>
              <Mascot pose="guepardo-de-bone-vermelho-fazendo-joinha" size={176} />
            </Float>
            <SpeedBurst trigger={order.id} onMount radius={120} count={14} />
          </motion.div>
          <SpeedStripes size={40} animate className="mt-2" />
          <h3 className="mt-3 font-display-italic text-[28px] font-black leading-8">{isPix ? "Pagamento confirmado!" : "Pedido feito!"}</h3>
          <p className="mt-2 max-w-[30ch] text-body text-text-secondary">
            {order.mode === "retirada" ? "Avisamos aqui quando estiver pronto para retirar." : `${order.when}. A gente avisa cada etapa por aqui.`}
          </p>
          {!isPix && <p className="mt-3 text-[15px] font-bold">Pagamento {order.payment === "cartao" ? "com cartão" : "em dinheiro"} {order.mode === "retirada" ? "no balcão" : "na entrega"}.</p>}
        </motion.div>
      ) : pixView === "indisponivel" ? (
        <div className="pt-5">
          <Banner tone="danger" title="O Pix está fora do ar agora.">
            Seu pedido está guardado. Tente de novo em alguns minutos ou troque para pagar {order.mode === "retirada" ? "no balcão" : "na entrega"}.
          </Banner>
          <div className="mt-4 flex flex-col gap-2">
            <Button block icon={<RefreshCw className="size-4" aria-hidden />} onClick={() => dispatch({ type: "pixView", value: "aguardando" })}>Tentar de novo</Button>
            <Button
              variant="secondary"
              block
              onClick={() => {
                dispatch({ type: "order", id: order.id, patch: { payment: "cartao", status: "preparando", times: ["agora"] } });
                dispatch({ type: "pixView", value: "pago" });
              }}
            >
              Pagar com cartão {order.mode === "retirada" ? "no balcão" : "na entrega"}
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center pt-5 text-center">
          <p className="text-body">Abra o app do seu banco e leia o QR Code, ou copie o código.</p>
          <div className="mt-4 rounded-lg p-3 ring-[1.5px] ring-border-divider">
            <FakeQr seed={order.id} />
          </div>
          <p className="mt-3 text-[15px]">
            Vale por <strong className="tabular-nums">{clock}</strong>
          </p>
          <div className="mt-4 w-full rounded-md bg-surface-sunken p-3 text-left">
            <p className="text-caption font-bold text-text-secondary">Pix copia e cola</p>
            <p className="mt-1 line-clamp-2 break-all font-mono text-[13px] leading-[18px]">{code}</p>
          </div>
          <Button block size="lg" className="mt-3" icon={<Copy className="size-4" aria-hidden />} onClick={copy}>
            Copiar código Pix
          </Button>
          <p className="mt-4 flex items-center gap-2 text-[15px] text-text-secondary" role="status">
            <motion.span animate={{ rotate: 360 }} transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }} className="inline-flex">
              <RefreshCw className="size-4" aria-hidden />
            </motion.span>
            Esta tela muda sozinha quando o banco confirmar.
          </p>
        </div>
      )}
    </Sheet>
  );
}
