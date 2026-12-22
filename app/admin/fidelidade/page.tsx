import type { Metadata } from "next";
import { LoyaltyPage } from "@admin/screens/Relations";

export const metadata: Metadata = { title: "Fidelidade · Painel A Veloz" };

export default function Page() {
  return <LoyaltyPage />;
}
