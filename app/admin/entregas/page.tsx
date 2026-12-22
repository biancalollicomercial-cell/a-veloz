import type { Metadata } from "next";
import { DeliveryPage } from "@admin/screens/Logistics";

export const metadata: Metadata = { title: "Entregas · Painel A Veloz" };

export default function Page() {
  return <DeliveryPage />;
}
