import type { Metadata } from "next";
import { HomePage } from "@site/screens/Shop";

export const metadata: Metadata = { title: "A Veloz Supermercado · Compre online e receba em casa" };

export default function Page() {
  return <HomePage />;
}
