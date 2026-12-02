import type { Metadata } from "next";
import { AuditPage } from "@admin/screens/Logistics";

export const metadata: Metadata = { title: "Auditoria · Painel A Veloz" };

export default function Page() {
  return <AuditPage />;
}
