import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPage } from "@site/screens/Shop";

export const metadata: Metadata = { title: "Busca · A Veloz Supermercado" };

export default function Page() {
  return (
    <Suspense>
      <SearchPage />
    </Suspense>
  );
}
