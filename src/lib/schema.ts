import { siteConfig } from "@/config/site";
import { CITIES } from "@/data/cities";
import { SERVICES, type FaqItem } from "@/data/services";

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export function buildBusinessSchema(pagePath = "/"): Record<string, unknown> {
  const canonicalUrl = pagePath === "/" ? siteConfig.domain : `${siteConfig.domain}${pagePath}`;

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: canonicalUrl,
    telephone: `+${siteConfig.whatsappNumber}`,
    email: siteConfig.email,
    priceRange: "$$",
    openingHours: [...siteConfig.openingHours.schema],
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.headquartersCity,
      addressRegion: siteConfig.state,
      addressCountry: "BR",
    },
    areaServed: CITIES.map((city) => ({
      "@type": "City",
      name: `${city.name} - ${city.state}`,
      url: `${siteConfig.domain}/atendimento/${city.slug}`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Serviços Especializados ${siteConfig.name}`,
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.shortDescription,
          url: `${siteConfig.domain}/servicos/${service.slug}`,
          areaServed: `${siteConfig.headquartersCity} e Região (DDD ${siteConfig.ddd})`,
        },
      })),
    },
  };
}

export function buildFaqSchema(faqs: readonly FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(items: readonly BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteConfig.domain : `${siteConfig.domain}${item.path}`,
    })),
  };
}

export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
