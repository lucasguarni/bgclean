import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { BeforeAfterShowcase } from "@/components/sections/BeforeAfterShowcase";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { QuoteFormSection } from "@/components/sections/QuoteFormSection";
import { ServiceChecklistSection } from "@/components/sections/ServiceChecklistSection";
import { ServiceComparisonSection } from "@/components/sections/ServiceComparisonSection";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ActionLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { getBeforeAfterById } from "@/data/before-after";
import { CITIES, FEATURED_CITIES } from "@/data/cities";
import { getServiceBySlug, SERVICES } from "@/data/services";
import {
  buildBreadcrumbSchema,
  buildBusinessSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/schema";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

interface ServicePageProps {
  readonly params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return {};
  }

  const canonical = `${siteConfig.domain}/servicos/${service.slug}`;

  return {
    title: service.seo.title,
    description: service.seo.description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: canonical,
      type: "article",
      locale: "pt_BR",
      images: [
        {
          url: `${siteConfig.domain}${service.heroImage.src}`,
          width: service.heroImage.width,
          height: service.heroImage.height,
          alt: service.heroImage.alt,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const pagePath = `/servicos/${service.slug}`;
  const breadcrumbs = [
    { name: "Início", path: "/" },
    { name: "Serviços", path: "/#servicos" },
    { name: service.name, path: pagePath },
  ] as const;

  const businessSchema = buildBusinessSchema(pagePath);
  const serviceSchema = buildServiceSchema(service);
  const faqSchema = buildFaqSchema(service.faqs);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const whatsappUrl = buildWhatsAppUrl({ serviceName: service.name });
  const beforeAfterItem = service.beforeAfterId
    ? getBeforeAfterById(service.beforeAfterId)
    : undefined;
  const relatedServices = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd data={businessSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-surface py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-hygiene-cyan-container px-4 py-1.5 text-xs font-semibold text-on-hygiene-cyan-container">
                <span className="h-2 w-2 rounded-full bg-hygiene-cyan" aria-hidden="true" />
                {service.heroBadge}
              </p>

              <h1 className="font-display text-[2rem] font-extrabold leading-[1.15] tracking-tight text-navy-authority sm:text-[2.75rem]">
                {service.h1}
              </h1>

              <p className="text-base leading-relaxed text-on-surface-muted sm:text-lg">
                {service.entityLeadParagraph}
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <TrackedWhatsAppLink
                  href={whatsappUrl}
                  ctaLocation="service_hero"
                  serviceName={service.name}
                  variant="whatsapp"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Orçamento para {service.shortName} no WhatsApp</span>
                </TrackedWhatsAppLink>
                <ActionLink href="#orcamento" variant="secondary" size="lg">
                  <span>Solicitar pelo Formulário</span>
                </ActionLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-outline-subtle bg-surface-subtle shadow-sm">
                <Image
                  src={service.heroImage.src}
                  alt={service.heroImage.alt}
                  width={service.heroImage.width}
                  height={service.heroImage.height}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 64rem) 100vw, 37.5rem"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-subtle py-16 lg:py-20">
        <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
              Como funciona o processo de {service.name}
            </h2>
          </div>

          <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step) => (
              <li
                key={step.stepNumber}
                className="flex flex-col gap-3 rounded-lg border border-outline-subtle bg-surface p-6 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-hygiene-cyan-container font-display text-base font-bold text-hygiene-cyan-text">
                  0{step.stepNumber}
                </span>
                <h3 className="font-display text-lg font-bold text-navy-authority">{step.title}</h3>
                <p className="text-sm leading-relaxed text-on-surface-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto grid max-w-[80rem] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority">
              O que está incluso no atendimento
            </h2>
            <ul className="mt-6 space-y-3">
              {service.technicalHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 rounded-lg border border-outline-subtle bg-surface-subtle p-4 text-sm font-medium text-navy-authority"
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

          <aside className="space-y-4 rounded-xl border border-outline-subtle bg-surface-subtle p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-navy-authority">
              Principais Cidades Atendidas (DDD {siteConfig.ddd})
            </h2>
            <p className="text-sm leading-relaxed text-on-surface-muted">
              Levamos equipamentos industriais e produtos registrados na ANVISA até todas as{" "}
              {CITIES.length} cidades do DDD {siteConfig.ddd}, incluindo:
            </p>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {FEATURED_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/atendimento/${city.slug}`}
                    className="flex items-center gap-2 rounded-md border border-outline-subtle bg-surface px-3 py-2.5 text-sm font-semibold text-navy-authority hover:border-hygiene-cyan transition-colors"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-hygiene-cyan" aria-hidden="true" />
                    <span>{city.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {beforeAfterItem && (
        <BeforeAfterShowcase
          items={[beforeAfterItem]}
          heading="Antes e Depois Real"
          subheading="Compare o estado original com o resultado após a aplicação do nosso protocolo técnico."
        />
      )}

      <ServiceChecklistSection
        checklist={service.detailedChecklist}
        idealProfiles={service.idealProfiles}
      />

      <ServiceComparisonSection comparison={service.comparison} />

      <FaqAccordion
        items={service.faqs}
        heading={`Dúvidas Frequentes sobre ${service.name}`}
      />

      <QuoteFormSection
        defaultService={service.slug}
        sourcePath={pagePath}
        heading={`Solicite seu orçamento para ${service.name}`}
        subheading="Informe seu WhatsApp e bairro/cidade no DDD 17 para receber uma proposta técnica transparente."
      />

      <section className="bg-surface-subtle py-14">
        <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-navy-authority">
            Outros Serviços Especializados
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((item) => (
              <Link
                key={item.slug}
                href={`/servicos/${item.slug}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-outline-subtle bg-surface p-4 text-sm font-semibold text-navy-authority hover:border-hygiene-cyan transition-colors"
              >
                <span>{item.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-hygiene-cyan-text" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FloatingWhatsApp serviceName={service.name} />
    </>
  );
}
