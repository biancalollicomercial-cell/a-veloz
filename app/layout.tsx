import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const anybody = localFont({
  src: "../fonts/anybody.woff2",
  variable: "--font-anybody",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "50% 150%" }],
  display: "swap",
});
const instrument = localFont({ src: "../fonts/instrument-sans.woff2", variable: "--font-instrument", weight: "400 700", display: "swap" });

const titulo = "Diva da Prospecção | Bianca Lolli, desenvolvimento comercial";
const descricao =
  "Bianca Lolli, a Diva da Prospecção: 13 anos de mercado comercial. Diagnóstico, consultoria, mentoria, treinamento de equipes, palestras e workshops de vendas.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: titulo,
  description: descricao,
  alternates: { canonical: "/" },
  authors: [{ name: "Bianca Lolli" }],
  openGraph: { type: "website", locale: "pt_BR", url: "/", siteName: "Diva da Prospecção", title: titulo, description: descricao, images: [{ url: "/og.png", width: 1200, height: 630, alt: "Bianca Lolli na porta aberta, ao lado do nome Diva da Prospecção" }] },
  twitter: { card: "summary_large_image", site: "@diva_prospeccao", title: titulo, description: descricao, images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#0b0a0b" };

const dados = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Bianca Lolli",
  alternateName: "Diva da Prospecção",
  jobTitle: "Especialista em desenvolvimento comercial",
  url: site.url,
  image: `${site.url}/fotos/retrato-800.webp`,
  knowsAbout: ["Prospecção ativa", "Outbound", "Vendas", "Desenvolvimento de equipes comerciais"],
  sameAs: site.canais.slice(0, 2).map((c) => c.url),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${anybody.variable} ${instrument.variable}`}>
      <body>
        <noscript><style>{`[data-surge]{opacity:1!important;transform:none!important}.abre{font-stretch:var(--ate,150%)!important}`}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
        {children}
      </body>
    </html>
  );
}
