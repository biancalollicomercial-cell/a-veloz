import type { Metadata } from "next";
import { PlansPage } from "@admin/screens/Relations";

export const metadata: Metadata = { title: "Planos mensais · Painel A Veloz" };

export default function Page() {
  return <PlansPage />;
}
