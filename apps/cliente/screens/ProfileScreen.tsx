"use client";
import { Bell, CircleHelp, Heart, Info, LogOut, Mail, MessageCircle, Phone, Receipt } from "lucide-react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { BrandHeader, Button, Float, ListRow, Mascot, Reveal, Switch, ease, useToast } from "@ds/components";
import { useCliente } from "../store";

function Group({ title, children, delay = 0 }: { title: string; children: ReactNode; delay?: number }) {
  return (
    <Reveal delay={delay}>
    <section className="mt-6" aria-label={title}>
      <h2 className="px-4 text-[17px] font-extrabold">{title}</h2>
      <div className="mx-4 mt-2 divide-y divide-border-divider overflow-hidden rounded-md ring-1 ring-inset ring-border-divider">{children}</div>
    </section>
    </Reveal>
  );
}

export function ProfileScreen() {
  const { state, dispatch } = useCliente();
  const toast = useToast();
  const u = state.user;
  const site = (what: string) => toast({ message: `${what} abre no site da A Veloz. Fora do protótipo.`, duration: 2600 });
  const contact = (kind: "email" | "phone") => {
    dispatch({ type: "contactKind", kind });
    dispatch({ type: "sheet", sheet: "contato" });
  };
  const initials = u?.name.split(" ").map((p) => p[0]).slice(0, 2).join("");

  return (
    <div className="flex h-full flex-col bg-surface-base">
      <BrandHeader title="Perfil">
        {u ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease, delay: 0.1 }} className="flex items-center gap-3">
            <motion.span initial={{ scale: 0.5, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.15 }} aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-pill bg-brand-yellow font-display-italic text-[22px] font-black text-brand-graphite ring-4 ring-white/25">
              {initials}
            </motion.span>
            <div className="min-w-0">
              <p className="truncate text-[20px] font-extrabold leading-6">{u.name}</p>
              <p className="truncate text-[15px] text-white/85">{u.email ?? u.phone}</p>
            </div>
          </motion.div>
        ) : (
          <div className="relative pr-[120px]">
            <p className="text-[20px] font-extrabold leading-6">Visitante</p>
            <p className="mt-1 text-[15px] leading-5 text-white/90">Entre para acompanhar pedidos e guardar seus favoritos.</p>
            <div className="mt-3 flex gap-2">
              <Button variant="secondary" onClick={() => dispatch({ type: "openAuth", mode: "entrar" })}>Entrar</Button>
              <button type="button" onClick={() => dispatch({ type: "openAuth", mode: "criar" })} className="h-11 rounded-md px-3 text-[17px] font-bold text-white underline underline-offset-4 active:bg-brand-wine">Criar conta</button>
            </div>
            <Float amount={5} className="absolute -bottom-6 -right-3">
              <Mascot pose="apresentando" size={130} />
            </Float>
          </div>
        )}
      </BrandHeader>
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-28">
        <Group title="Minha conta">
          <ListRow icon={Receipt} label="Meus pedidos" onClick={() => dispatch({ type: "tab", tab: "pedidos" })} />
          <ListRow icon={Heart} label="Favoritos" detail={state.favorites.length ? `${state.favorites.length} salvos` : undefined} onClick={() => dispatch({ type: "push", entry: { kind: "favoritos" } })} />
          <div className="flex min-h-[52px] items-center gap-3 px-4 py-2">
            <Bell className="size-[22px] shrink-0" aria-hidden />
            <span className="min-w-0 flex-1">
              <span className="block text-body">Notificações do pedido</span>
              <span className="block text-caption text-text-secondary">{state.notifications ? "Avisamos cada etapa" : "Desligadas"}</span>
            </span>
            <Switch label="Notificações do pedido" checked={state.notifications} onChange={(v) => dispatch({ type: "notifications", value: v })} />
          </div>
        </Group>

        {u && (
          <Group title="Contato" delay={0.06}>
            <ListRow icon={Mail} label="E-mail" detail={u.email ?? "Adicionar e-mail"} onClick={() => contact("email")} />
            <ListRow icon={Phone} label="Telefone" detail={u.phone ?? "Adicionar telefone"} onClick={() => contact("phone")} />
          </Group>
        )}

        <Group title="Ajuda" delay={0.12}>
          <ListRow icon={CircleHelp} label="Central de ajuda" onClick={() => site("A central de ajuda")} />
          <ListRow icon={MessageCircle} label="Fale conosco" onClick={() => site("O fale conosco")} />
          <ListRow icon={Info} label="Sobre nós" onClick={() => site("A página sobre nós")} />
        </Group>

        {u && (
          <div className="mx-4 mt-6 overflow-hidden rounded-md ring-1 ring-inset ring-border-divider">
            <ListRow icon={LogOut} label="Sair da conta" tone="danger" onClick={() => dispatch({ type: "dialog", dialog: "sair" })} />
          </div>
        )}
        <p className="mt-6 text-center text-caption text-text-secondary">Versão 1.0 (protótipo)</p>
      </div>
    </div>
  );
}
