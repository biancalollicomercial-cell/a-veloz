import type { Metadata } from "next";
import { AccountPage } from "@site/screens/Account";

export const metadata: Metadata = { title: "Minha conta · A Veloz Supermercado" };

export default function Page() {
  return <AccountPage />;
}
