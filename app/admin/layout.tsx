import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminShell } from "@admin/Shell";

export const metadata: Metadata = { title: "Painel administrativo · A Veloz" };

export default function Layout({ children }: { children: ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
