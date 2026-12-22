import type { Metadata } from "next";
import { StockPage } from "@admin/screens/Catalog";

export const metadata: Metadata = { title: "Estoque · Painel A Veloz" };

export default function Page() {
  return <StockPage />;
}
