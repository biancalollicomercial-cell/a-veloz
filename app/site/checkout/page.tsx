import type { Metadata } from "next";
import { CheckoutPage } from "@site/screens/Checkout";

export const metadata: Metadata = { title: "Finalizar compra · A Veloz Supermercado" };

export default function Page() {
  return <CheckoutPage />;
}
