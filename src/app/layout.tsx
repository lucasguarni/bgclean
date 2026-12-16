import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { Footer } from "@/components/layout/Footer";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { WebMcpProvider } from "@/components/webmcp/WebMcpProvider";
import { siteConfig } from "@/config/site";
import { buildWebsiteSchema } from "@/lib/schema";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "600 800",
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default: `${siteConfig.name} — Limpeza Técnica, Estofados e Mármore em São José do Rio Preto`,
    template: `%s`,
  },
  description: siteConfig.description,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: [{ url: "/favicon-48x48.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Limpeza Técnica em São José do Rio Preto e Região`,
    description: siteConfig.description,
    url: siteConfig.domain,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const websiteSchema = buildWebsiteSchema();

  return (
    <html lang="pt-BR" className={`${plusJakartaSans.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface text-on-surface pb-20 lg:pb-0">
        <GoogleAnalytics measurementId={siteConfig.analytics.gaMeasurementId} />
        <WebMcpProvider />
        <link rel="me" href={siteConfig.social.instagramUrl} />
        <link rel="ard" href="/.well-known/ard.json" />
        <JsonLd data={websiteSchema} />
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-navy-authority focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-on-navy-authority"
        >
          Ir para o conteúdo principal
        </a>
        <StickyHeader />
        <main id="conteudo-principal" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
