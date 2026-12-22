import type { Metadata } from "next";
import { EntregadorPrototype } from "@entregador/EntregadorPrototype";

export const metadata: Metadata = { title: "App do entregador · A Veloz" };

export default function Page() {
  return <EntregadorPrototype />;
}
