import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteShell } from "@site/Shell";

export const metadata: Metadata = { title: "A Veloz Supermercado · Site" };

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
