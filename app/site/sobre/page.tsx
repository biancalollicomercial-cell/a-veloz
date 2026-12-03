import type { Metadata } from "next";
import { AboutPage } from "@site/screens/Info";

export const metadata: Metadata = { title: "Sobre · A Veloz Supermercado" };

export default function Page() {
  return <AboutPage />;
}
