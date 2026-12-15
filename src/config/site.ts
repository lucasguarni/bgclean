export interface SiteSocialConfig {
  readonly instagramUrl: string;
  readonly instagramHandle: string;
  readonly googleBusinessProfileUrl?: string;
  readonly facebookUrl?: string;
  readonly sameAs: readonly string[];
}

export interface GeoCoordinatesConfig {
  readonly latitude: number;
  readonly longitude: number;
}

export interface SiteLogoConfig {
  readonly defaultSrc: string;
  readonly lightSrc: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

export interface SiteAnalyticsConfig {
  readonly gaMeasurementId?: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly legalName: string;
  readonly alternateNames: readonly string[];
  readonly tagline: string;
  readonly description: string;
  readonly domain: string;
  readonly logo: SiteLogoConfig;
  readonly analytics: SiteAnalyticsConfig;
  readonly phoneDisplay: string;
  readonly whatsappNumber: string;
  readonly email: string;
  readonly headquartersCity: string;
  readonly state: string;
  readonly ddd: string;
  readonly geo: GeoCoordinatesConfig;
  readonly social: SiteSocialConfig;
  readonly openingHours: {
    readonly display: string;
    readonly schema: readonly string[];
  };
  readonly referenceNeighborhoods: readonly string[];
}

function normalizeUrl(raw: string | undefined, fallback: string): string {
  const value = (raw ?? fallback).trim();
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

function normalizeOptionalUrl(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  if (!value || !/^https?:\/\//i.test(value)) {
    return undefined;
  }
  return value.endsWith("/") ? value.slice(0, -1) : value;
}

function normalizeDigits(raw: string | undefined, fallback: string): string {
  const digits = (raw ?? fallback).replace(/\D/g, "");
  return digits.length >= 10 ? digits : fallback;
}

function normalizeCoordinate(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function normalizeGaMeasurementId(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  if (!value || !/^G-[A-Z0-9]+$/i.test(value)) {
    return undefined;
  }
  return value.toUpperCase();
}

const brandName = (process.env.NEXT_PUBLIC_BRAND_NAME ?? "BGClean").trim() || "BGClean";
const instagramUrl = normalizeUrl(
  process.env.NEXT_PUBLIC_INSTAGRAM_URL,
  "https://www.instagram.com/bgclean_limpezaespecializada"
);
const instagramHandle =
  (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "@bgclean_limpezaespecializada").trim() ||
  "@bgclean_limpezaespecializada";
const googleBusinessProfileUrl = normalizeOptionalUrl(process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_URL);
const facebookUrl = normalizeOptionalUrl(process.env.NEXT_PUBLIC_FACEBOOK_URL);

const sameAs = Array.from(
  new Set(
    [instagramUrl, googleBusinessProfileUrl, facebookUrl].filter(
      (url): url is string => Boolean(url)
    )
  )
);

export const siteConfig: SiteConfig = {
  name: brandName,
  legalName: `${brandName} Limpeza Especializada`,
  alternateNames: [
    `${brandName} Limpeza Especializada`,
    `${brandName} São José do Rio Preto`,
    `${brandName} DDD 17`,
    instagramHandle,
  ],
  tagline: "Limpeza Técnica, Higienização e Restauração de Superfícies",
  description:
    "Empresa especializada em higienização profunda de estofados, recuperação e limpeza de mármore, granito, pisos e pedras, limpeza pós-obra, recuperação de box de banheiro e lavagem de tapetes e cortinas em São José do Rio Preto - SP e região (DDD 17).",
  domain: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL, "https://bgclean.com.br"),
  logo: {
    defaultSrc: "/images/logo-bgclean-limpeza-especializada-sao-jose-do-rio-preto.webp",
    lightSrc: "/images/logo-bgclean-limpeza-especializada-clara-sao-jose-do-rio-preto.webp",
    width: 429,
    height: 240,
    alt: `${brandName} Limpeza Especializada — São José do Rio Preto e Região (DDD 17)`,
  },
  analytics: {
    gaMeasurementId: normalizeGaMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
  },
  phoneDisplay:
    (process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "(17) 99999-9999").trim() || "(17) 99999-9999",
  whatsappNumber: normalizeDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, "5517999999999"),
  email:
    (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contato@bgclean.com.br").trim() ||
    "contato@bgclean.com.br",
  headquartersCity: "São José do Rio Preto",
  state: "SP",
  ddd: "17",
  geo: {
    latitude: normalizeCoordinate(process.env.NEXT_PUBLIC_GEO_LAT, -20.81972),
    longitude: normalizeCoordinate(process.env.NEXT_PUBLIC_GEO_LNG, -49.37944),
  },
  social: {
    instagramUrl,
    instagramHandle,
    googleBusinessProfileUrl,
    facebookUrl,
    sameAs,
  },
  openingHours: {
    display: "Segunda a Sábado, das 08h às 18h",
    schema: ["Mo-Sa 08:00-18:00"],
  },
  referenceNeighborhoods: [
    "Condomínio Damha",
    "Quinta do Golfe",
    "Georgina Business Park",
    "Redentora",
    "Vila Imperial",
  ],
};
