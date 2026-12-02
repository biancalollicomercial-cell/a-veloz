import type { Metadata } from "next";
import { ProductsPage } from "@admin/screens/Catalog";

export const metadata: Metadata = { title: "Produtos · Painel A Veloz" };

export default function Page() {
  return <ProductsPage />;
}
