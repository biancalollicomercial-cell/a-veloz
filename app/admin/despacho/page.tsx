import type { Metadata } from "next";
import { DispatchPage } from "@admin/screens/Operation";

export const metadata: Metadata = { title: "Despacho · Painel A Veloz" };

export default function Page() {
  return <DispatchPage />;
}
