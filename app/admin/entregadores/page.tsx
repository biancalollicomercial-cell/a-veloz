import type { Metadata } from "next";
import { CouriersPage } from "@admin/screens/Logistics";

export const metadata: Metadata = { title: "Entregadores · Painel A Veloz" };

export default function Page() {
  return <CouriersPage />;
}
