import { siteConfig } from "@/config/site";
import { CITIES } from "@/data/cities";
import { SERVICES, type FaqItem, type ServiceItem } from "@/data/services";

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export function buildWebsiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.domain}/#website`,
    url: siteConfig.domain,
    name: siteConfig.legalName,
    alternateName: [...siteConfig.alternateNames],
    inLanguage: "pt-BR",
    publisher: {
      "@id": `${siteConfig.domain}/#organization`,
    },
  };
}

export function buildBusinessSchema(pagePath = "/"): Record<string, unknown> {
  const canonicalUrl = pagePath === "/" ? siteConfig.domain : `${siteConfig.domain}${pagePath}`;
  const logoAbsoluteUrl = `${siteConfig.domain}${siteConfig.logo.defaultSrc}`;

  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteConfig.domain}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: [...siteConfig.alternateNames],
    logo: {
      "@type": "ImageObject",
      url: logoAbsoluteUrl,
      width: siteConfig.logo.width,
      height: siteConfig.logo.height,
    },
    image: logoAbsoluteUrl,
    brand: {
      "@type": "Brand",
      name: siteConfig.legalName,
      logo: logoAbsoluteUrl,
      sameAs: [...siteConfig.social.sameAs],
    },
    description: siteConfig.description,
    url: canonicalUrl,
    sameAs: [...siteConfig.social.sameAs],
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
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    knowsAbout: SERVICES.map((service) => service.name),
    areaServed: CITIES.map((city) => ({
      "@type": "City",
      name: `${city.name} - ${city.state}`,
      url: `${siteConfig.domain}/atendimento/${city.slug}`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Serviços Especializados ${siteConfig.legalName}`,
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

export function buildServiceSchema(service: ServiceItem): Record<string, unknown> {
  const serviceUrl = `${siteConfig.domain}/servicos/${service.slug}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: `${service.name} em ${siteConfig.headquartersCity} (Rio Preto)`,
    serviceType: service.name,
    description: service.entityLeadParagraph,
    url: serviceUrl,
    provider: {
      "@id": `${siteConfig.domain}/#organization`,
    },
    areaServed: [
      {
        "@type": "City",
        name: siteConfig.headquartersCity,
        alternateName: "Rio Preto",
        addressRegion: siteConfig.state,
        addressCountry: "BR",
      },
      {
        "@type": "AdministrativeArea",
        name: `Região de ${siteConfig.headquartersCity} (DDD ${siteConfig.ddd})`,
      },
    ],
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
