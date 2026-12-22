import type { Metadata } from "next";
import { DashboardPage } from "@admin/screens/Operation";

export const metadata: Metadata = { title: "Dashboard · Painel A Veloz" };

export default function Page() {
  return <DashboardPage />;
}
