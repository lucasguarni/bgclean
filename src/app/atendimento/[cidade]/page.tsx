import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { QuoteFormSection } from "@/components/sections/QuoteFormSection";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ActionLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { CITIES, FEATURED_CITIES, getCityBySlug } from "@/data/cities";
import {
  buildBreadcrumbSchema,
  buildBusinessSchema,
  buildFaqSchema,
} from "@/lib/schema";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((city) => ({ cidade: city.slug }));
}

interface CityPageProps {
  readonly params: Promise<{ cidade: string }>;
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { cidade } = await params;
  const city = getCityBySlug(cidade);
  if (!city) {
    return {};
  }

  const canonical = `${siteConfig.domain}/atendimento/${city.slug}`;

  return {
    title: city.seo.title,
    description: city.seo.description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: city.seo.title,
      description: city.seo.description,
      url: canonical,
      type: "website",
      locale: "pt_BR",
    },
  };
}

export default async function CityLandingPage({ params }: CityPageProps) {
  const { cidade } = await params;
  const city = getCityBySlug(cidade);

  if (!city) {
    notFound();
  }

  const pagePath = `/atendimento/${city.slug}`;
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Área de Atendimento", path: "/#diferenciais" },
    { name: `${city.name} - ${city.state}`, path: pagePath },
  ] as const;

  const businessSchema = buildBusinessSchema(pagePath);
  const faqSchema = buildFaqSchema(city.faqs);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const whatsappUrl = buildWhatsAppUrl({ cityName: `${city.name} - ${city.state}` });
  const otherFeaturedCities = FEATURED_CITIES.filter((item) => item.slug !== city.slug);
  const allOtherCities = CITIES.filter((item) => item.slug !== city.slug);

  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-surface py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-hygiene-cyan-container px-4 py-1.5 text-xs font-semibold text-on-hygiene-cyan-container">
              <MapPin className="h-3.5 w-3.5 text-hygiene-cyan" aria-hidden="true" />
              {city.travelFeeNote}
            </p>

            <h1 className="font-display text-[2rem] font-extrabold leading-[1.15] tracking-tight text-navy-authority sm:text-[2.75rem]">
              {city.h1}
            </h1>

            <p className="text-base leading-relaxed text-on-surface-muted sm:text-lg">
              {city.entityLeadParagraph}
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <TrackedWhatsAppLink
                href={whatsappUrl}
                ctaLocation="city_hero"
                cityName={`${city.name} - ${city.state}`}
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Orçamento em {city.name} no WhatsApp</span>
              </TrackedWhatsAppLink>
              <ActionLink href="#servicos" variant="secondary" size="lg">
                <span>Ver Serviços Disponíveis</span>
              </ActionLink>
            </div>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {city.localHighlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 rounded-lg border border-outline-subtle bg-surface-subtle p-5 text-sm font-medium text-navy-authority"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-hygiene-cyan"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ServicesGrid
        heading={`Serviços Disponíveis em ${city.name} - ${city.state}`}
        subheading={`Atendimento em domicílio e empresas em ${city.name} com extratoras industriais, politrizes sem poeira e produtos registrados na ANVISA.`}
      />

      <FaqAccordion
        items={city.faqs}
        heading={`Dúvidas sobre Atendimento em ${city.name}`}
      />

      <QuoteFormSection
        defaultLocation={`${city.name} - ${city.state}`}
        sourcePath={pagePath}
        heading={`Solicite seu orçamento em ${city.name}`}
        subheading={`Informe o serviço desejado e seu bairro em ${city.name} para receber uma proposta rápida pelo WhatsApp.`}
      />

      <section className="bg-surface-subtle py-14">
        <div className="mx-auto max-w-[80rem] px-4 sm:px-6 space-y-6">
          <h2 className="font-display text-2xl font-bold text-navy-authority">
            Outras Cidades Atendidas na Região DDD {siteConfig.ddd}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {otherFeaturedCities.map((other) => (
              <Link
                key={other.slug}
                href={`/atendimento/${other.slug}`}
                className="flex items-center gap-2 rounded-lg border border-outline-subtle bg-surface px-4 py-3 text-sm font-semibold text-navy-authority hover:border-hygiene-cyan transition-colors"
              >
                <MapPin className="h-4 w-4 shrink-0 text-hygiene-cyan" aria-hidden="true" />
                <span>{other.name}</span>
              </Link>
            ))}
          </div>

          <details className="rounded-lg border border-outline-subtle bg-surface p-5">
            <summary className="cursor-pointer font-display text-sm font-bold text-navy-authority">
              Ver todas as {CITIES.length} cidades atendidas no DDD {siteConfig.ddd}
            </summary>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {allOtherCities.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/atendimento/${other.slug}`}
                    className="text-on-surface-muted hover:text-hygiene-cyan-text hover:underline"
                  >
                    {other.name}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <FloatingWhatsApp cityName={`${city.name} - ${city.state}`} />
    </>
  );
}
