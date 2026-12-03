import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginPage } from "@site/screens/Account";

export const metadata: Metadata = { title: "Entrar · A Veloz Supermercado" };

export default function Page() {
  return (
    <Suspense>
      <LoginPage />
    </Suspense>
  );
}
