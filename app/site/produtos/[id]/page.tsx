import type { Metadata } from "next";
import { products } from "@site/data";
import { ProductPage } from "@site/screens/Shop";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...products.map((p) => ({ id: p.id })), { id: "produto-que-nao-existe" }];
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = products.find((x) => x.id === id);
  return { title: `${p ? p.name : "Produto não encontrado"} · A Veloz Supermercado` };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductPage id={id} />;
}
