import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Garante que <title>, <meta name="description"> e canonical sejam sempre renderizados
  // diretamente no <head> (sem streaming de metadata no <body>), atendendo Lighthouse e todos os crawlers de IA.
  htmlLimitedBots: /.*/,
  // Inline do bundle CSS (~7 KiB) direto no <head>, eliminando a cadeia crítica de requisição bloqueante no PageSpeed.
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Link",
            value: "</.well-known/ard.json>; rel=\"ard\"",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
