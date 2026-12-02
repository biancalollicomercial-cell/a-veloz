import type { Metadata } from "next";
import { CustomersPage } from "@admin/screens/Relations";

export const metadata: Metadata = { title: "Clientes · Painel A Veloz" };

export default function Page() {
  return <CustomersPage />;
}
