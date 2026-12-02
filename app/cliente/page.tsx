import type { Metadata } from "next";
import { ClientePrototype } from "@cliente/ClientePrototype";

export const metadata: Metadata = { title: "App do cliente · A Veloz" };

export default function Page() {
  return <ClientePrototype />;
}
