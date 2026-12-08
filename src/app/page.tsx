import type { Metadata } from "next";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { BeforeAfterShowcase } from "@/components/sections/BeforeAfterShowcase";
import { DifferentialsBar } from "@/components/sections/DifferentialsBar";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuoteFormSection } from "@/components/sections/QuoteFormSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { BEFORE_AFTER_CASES } from "@/data/before-after";
import { HOME_FAQS } from "@/data/services";
import { buildBusinessSchema, buildFaqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Higienização de Estofados, Mármore e Pós-Obra em São José do Rio Preto`,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.domain,
  },
  openGraph: {
    title: `${siteConfig.name} — Limpeza Técnica em São José do Rio Preto e DDD 17`,
    description: siteConfig.description,
    url: siteConfig.domain,
    type: "website",
    locale: "pt_BR",
  },
};

export default function HomePage() {
  const businessSchema = buildBusinessSchema("/");
  const faqSchema = buildFaqSchema(HOME_FAQS);

  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={faqSchema} />
      <HeroSection />
      <ServicesGrid />
      <BeforeAfterShowcase items={BEFORE_AFTER_CASES} />
      <DifferentialsBar />
      <TestimonialsSection />
      <FaqAccordion items={HOME_FAQS} />
      <QuoteFormSection sourcePath="/" />
      <FloatingWhatsApp />
    </>
  );
}
