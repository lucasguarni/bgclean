export interface SiteConfig {
  readonly name: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly description: string;
  readonly domain: string;
  readonly phoneDisplay: string;
  readonly whatsappNumber: string;
  readonly email: string;
  readonly headquartersCity: string;
  readonly state: string;
  readonly ddd: string;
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

function normalizeDigits(raw: string | undefined, fallback: string): string {
  const digits = (raw ?? fallback).replace(/\D/g, "");
  return digits.length >= 10 ? digits : fallback;
}

const brandName = (process.env.NEXT_PUBLIC_BRAND_NAME ?? "BGClean").trim() || "BGClean";

export const siteConfig: SiteConfig = {
  name: brandName,
  legalName: `${brandName} Limpeza Técnica e Restauração Especializada`,
  tagline: "Limpeza Técnica, Higienização e Restauração de Superfícies",
  description:
    "Empresa especializada em higienização profunda de estofados, recuperação e polimento de mármore, limpeza pós-obra, recuperação de box de banheiro e lavagem de tapetes e cortinas em São José do Rio Preto - SP e região (DDD 17).",
  domain: normalizeUrl(process.env.NEXT_PUBLIC_SITE_URL, "https://bgclean.com.br"),
  phoneDisplay: (process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "(17) 99999-9999").trim() || "(17) 99999-9999",
  whatsappNumber: normalizeDigits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, "5517999999999"),
  email: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contato@bgclean.com.br").trim() || "contato@bgclean.com.br",
  headquartersCity: "São José do Rio Preto",
  state: "SP",
  ddd: "17",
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
