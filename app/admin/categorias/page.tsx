import type { Metadata } from "next";
import { CategoriesPage } from "@admin/screens/Catalog";

export const metadata: Metadata = { title: "Categorias · Painel A Veloz" };

export default function Page() {
  return <CategoriesPage />;
}
