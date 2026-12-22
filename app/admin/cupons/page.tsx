import type { Metadata } from "next";
import { CouponsPage } from "@admin/screens/Catalog";

export const metadata: Metadata = { title: "Cupons · Painel A Veloz" };

export default function Page() {
  return <CouponsPage />;
}
