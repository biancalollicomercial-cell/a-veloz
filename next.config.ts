import type { NextConfig } from "next";

// O site é todo estático: o build gera a pasta out/, que o Cloudflare serve direto.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};
export default config;
