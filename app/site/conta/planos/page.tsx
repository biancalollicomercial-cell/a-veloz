import type { Metadata } from "next";
import { PlansPage } from "@site/screens/Account";

export const metadata: Metadata = { title: "Plano mensal · A Veloz Supermercado" };

export default function Page() {
  return <PlansPage />;
}
