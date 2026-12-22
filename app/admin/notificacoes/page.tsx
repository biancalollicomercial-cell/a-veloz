import type { Metadata } from "next";
import { NoticesPage } from "@admin/screens/Relations";

export const metadata: Metadata = { title: "Notificações · Painel A Veloz" };

export default function Page() {
  return <NoticesPage />;
}
