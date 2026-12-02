import type { Metadata } from "next";
import { OrdersPage } from "@admin/screens/Operation";

export const metadata: Metadata = { title: "Pedidos · Painel A Veloz" };

export default function Page() {
  return <OrdersPage />;
}
