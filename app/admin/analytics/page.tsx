import type { Metadata } from "next";
import { AnalyticsPage } from "@admin/screens/Logistics";

export const metadata: Metadata = { title: "Analytics · Painel A Veloz" };

export default function Page() {
  return <AnalyticsPage />;
}
