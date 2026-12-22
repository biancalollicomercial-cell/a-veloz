import type { Metadata } from "next";
import { CartPage } from "@site/screens/Shop";

export const metadata: Metadata = { title: "Carrinho · A Veloz Supermercado" };

export default function Page() {
  return <CartPage />;
}
