import type { Metadata } from "next";
import { LoyaltyPage } from "@site/screens/Account";

export const metadata: Metadata = { title: "Seus pontos · A Veloz Supermercado" };

export default function Page() {
  return <LoyaltyPage />;
}
