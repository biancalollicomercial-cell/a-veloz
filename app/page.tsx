import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo, SpeedStripes } from "@ds/components";

const products = [
  { href: "/cliente", name: "App do cliente", detail: "16 telas, onboarding e criar conta", status: "Em validação", ready: true },
  { href: "/entregador", name: "App do entregador", detail: "13 telas, da oferta de rota à entrega com código", status: "Em validação", ready: true },
  { href: "/site", name: "Site", detail: "16 telas, do computador ao celular", status: "Em validação", ready: true },
  { href: "/admin", name: "Painel administrativo", detail: "16 páginas, do dashboard à auditoria", status: "Em validação", ready: true },
];

export default function Home() {
  return (
    <main className="min-h-dvh bg-surface-base">
      <header className="bg-brand-red">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <Logo variant="branca" width={150} />
          <span className="text-[15px] font-bold text-text-on-brand">Protótipos · dados fictícios</span>
        </div>
      </header>
      <section className="mx-auto max-w-5xl px-6 pb-20 pt-14">
        <h1 className="flex items-end gap-3 font-display-italic text-[48px] font-black leading-[48px] text-brand-wine">
          Produtos digitais
          <SpeedStripes size={44} className="mb-1.5" />
        </h1>
        <p className="mt-4 max-w-[56ch] text-body text-text-secondary">
          Todos usam o mesmo Design System. Nada aqui está ligado ao sistema de produção: preços, pedidos e clientes são inventados para testar os fluxos.
        </p>
        <ul className="mt-10 divide-y divide-border-divider border-y border-border-divider">
          {products.map((p) => {
            const body = (
              <>
                <span className="flex-1">
                  <span className="block text-subtitle">{p.name}</span>
                  <span className="block text-[15px] text-text-secondary">{p.detail}</span>
                </span>
                <span className={p.ready ? "rounded-pill bg-brand-yellow px-3 py-1 text-support text-brand-graphite" : "text-[15px] text-text-secondary"}>{p.status}</span>
                {p.ready && <ArrowRight className="size-5" aria-hidden />}
              </>
            );
            return (
              <li key={p.name}>
                {p.href ? (
                  <Link href={p.href} className="flex items-center gap-4 py-5 transition-colors hover:bg-surface-sunken">
                    {body}
                  </Link>
                ) : (
                  <div className="flex items-center gap-4 py-5">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}
