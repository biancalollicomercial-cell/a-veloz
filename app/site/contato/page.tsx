import type { Metadata } from "next";
import { ContactPage } from "@site/screens/Info";

export const metadata: Metadata = { title: "Contato · A Veloz Supermercado" };

export default function Page() {
  return <ContactPage />;
}
