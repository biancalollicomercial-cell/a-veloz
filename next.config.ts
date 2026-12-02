import type { NextConfig } from "next";

// output "export" gera um site estático em out/, publicado no Netlify sem servidor.
const nextConfig: NextConfig = { reactStrictMode: true, devIndicators: false, output: "export", trailingSlash: true };
export default nextConfig;
