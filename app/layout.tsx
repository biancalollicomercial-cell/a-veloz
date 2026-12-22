import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Veloz · Design System e protótipos",
  description: "Protótipos navegáveis dos produtos digitais da A Veloz. Dados fictícios.",
  icons: { icon: "/assets/logo/monograma-av-sobre-vermelho.webp" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#D00123",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
