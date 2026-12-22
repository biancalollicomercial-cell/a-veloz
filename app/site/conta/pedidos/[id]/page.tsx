import type { Metadata } from "next";
import { demoOrders } from "@site/data";
import { OrderPage } from "@site/screens/Account";

export const dynamicParams = false;
/** Pedidos de exemplo mais os números que o checkout do protótipo cria (4849 em diante). */
export function generateStaticParams() {
  const created = Array.from({ length: 12 }, (_, i) => String(4849 + i));
  return [...demoOrders.map((o) => ({ id: o.id })), ...created.map((id) => ({ id }))];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return { title: `Pedido ${id} · A Veloz Supermercado` };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderPage id={id} />;
}
