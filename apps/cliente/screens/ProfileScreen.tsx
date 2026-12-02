"use client";
import { Bell, CircleHelp, Heart, Info, LogOut, Mail, MessageCircle, Phone, Receipt } from "lucide-react";
import type { ReactNode } from "react";
import { Button, LargeTitle, ListRow, Mascot, Switch, useToast } from "@ds/components";
import { useCliente } from "../store";

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-6" aria-label={title}>
      <h2 className="px-4 text-[17px] font-extrabold">{title}</h2>
      <div className="mx-4 mt-2 divide-y divide-border-divider overflow-hidden rounded-md ring-1 ring-inset ring-border-divider">{children}</div>
    </section>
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
    <div className="flex h-full flex-col bg-surface-base pt-[var(--top-inset)]">
      <LargeTitle>Perfil</LargeTitle>
      <div className="no-scrollbar flex-1 overflow-y-auto overscroll-contain pb-28">
        {u ? (
          <div className="mx-4 mt-4 flex items-center gap-4 rounded-lg bg-surface-brand p-4">
            <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-pill bg-brand-wine font-display-italic text-[22px] font-black text-text-on-brand">{initials}</span>
            <div className="min-w-0">
              <p className="truncate text-[20px] font-extrabold leading-6">{u.name}</p>
              <p className="truncate text-[15px] text-text-secondary">{u.email ?? u.phone}</p>
            </div>
          </div>
        ) : (
          <div className="relative mx-4 mt-4 overflow-hidden rounded-lg bg-surface-brand p-5 pr-[124px]">
            <p className="text-[20px] font-extrabold leading-6">Visitante</p>
            <p className="mt-1 text-[15px] leading-5 text-text-secondary">Entre para acompanhar pedidos e guardar seus favoritos.</p>
            <Button className="mt-4" onClick={() => dispatch({ type: "sheet", sheet: "entrar" })}>Entrar</Button>
            <Mascot pose="apresentando" size={132} className="absolute -bottom-2 -right-3" />
          </div>
        )}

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
          <Group title="Contato">
            <ListRow icon={Mail} label="E-mail" detail={u.email ?? "Adicionar e-mail"} onClick={() => contact("email")} />
            <ListRow icon={Phone} label="Telefone" detail={u.phone ?? "Adicionar telefone"} onClick={() => contact("phone")} />
          </Group>
        )}

        <Group title="Ajuda">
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
