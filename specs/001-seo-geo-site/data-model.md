# Data Model & Contracts: Plataforma Web BGClean

**Feature**: `001-seo-geo-site` | **Date**: 2026-12-08

## 1. SiteConfig (`src/config/site.ts`)

Single source of truth para identidade da marca, SEO canônico e contato DDD 17.

```ts
export interface SiteConfig {
  name: string;                    // Default: "BGClean" (sobrescrevível via env)
  legalName: string;               // Ex.: "BGClean Limpeza Técnica e Restauração"
  tagline: string;                 // "Limpeza Técnica, Higienização e Restauração de Superfícies"
  domain: string;                  // NEXT_PUBLIC_SITE_URL || "https://bgclean.com.br"
  phoneDisplay: string;            // "(17) 99999-9999"
  whatsappNumber: string;          // "5517999999999" (somente dígitos)
  email: string;                   // "contato@bgclean.com.br"
  headquartersCity: string;        // "São José do Rio Preto"
  state: string;                   // "SP"
  ddd: string;                     // "17"
  openingHours: {
    display: string;               // "Segunda a Sábado, das 08h às 18h"
    schema: string[];              // ["Mo-Sa 08:00-18:00"]
  };
  referenceNeighborhoods: string[]; // ["Damha", "Quinta do Golfe", "Georgina Business Park", "Redentora", "Vila Imperial"]
}
```

## 2. ServiceItem (`src/data/services.ts`)

Representa cada um dos 5 serviços core com dados completos para renderização SSR, SEO e GEO.

```ts
export type ServiceSlug =
  | "higienizacao-de-estofados"
  | "recuperacao-de-marmore"
  | "limpeza-pos-obra"
  | "limpeza-box-banheiro"
  | "limpeza-tapetes-cortinas";

export interface FaqItem {
  question: string;
  answer: string; // Regra GEO: resposta direta na 1ª frase, 40 a 60 palavras
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  stitchScreenId: string;
  icon: "sofa" | "sparkles" | "hard-hat" | "droplets" | "blinds";
  heroBadge: string;
  h1: string;
  shortDescription: string;        // Usado no card da Home
  entityLeadParagraph: string;     // 1º parágrafo GEO: Empresa -> Serviço -> Técnica -> Cidades DDD 17
  processSteps: ProcessStep[];
  technicalHighlights: string[];
  heroImage: {
    src: string;                   // /images/<servico>-sao-jose-do-rio-preto.webp
    alt: string;                   // Ação técnica + cidade
    width: number;
    height: number;
  };
  faqs: FaqItem[];                 // Mínimo 3-5 perguntas sincronizadas com FAQPage JSON-LD
  seo: {
    title: string;
    description: string;
  };
}
```

## 3. CityItem (`src/data/cities.ts`)

Representa cada uma das 7 cidades da cobertura DDD 17.

```ts
export type CitySlug =
  | "sao-jose-do-rio-preto"
  | "bady-bassitt"
  | "mirassol"
  | "cedral"
  | "catanduva"
  | "votuporanga"
  | "olimpia";

export interface CityItem {
  slug: CitySlug;
  name: string;
  state: "SP";
  isHeadquarters: boolean;
  travelFeeNote: string;           // Ex.: "Sede — atendimento sem taxa de deslocamento"
  h1: string;
  entityLeadParagraph: string;     // Texto único regionalizado (evita conteúdo duplicado)
  localHighlights: string[];       // Bairros/condomínios ou características regionais
  faqs: FaqItem[];                 // FAQs locais (deslocamento, prazo, orçamento)
  seo: {
    title: string;
    description: string;
  };
}
```

## 4. BeforeAfterComparison & Testimonial

```ts
export interface BeforeAfterComparison {
  id: string;
  title: string;
  serviceSlug: ServiceSlug;
  location: string;                // Ex.: "Condomínio Damha - São José do Rio Preto"
  technicalNote: string;
  beforeImage: { src: string; alt: string; width: number; height: number };
  afterImage: { src: string; alt: string; width: number; height: number };
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;                // Bairro/Condomínio + Cidade
  serviceName: string;
  rating: 5;
  quote: string;
}
```

## 5. Server Action Contract: `submitQuoteAction` (`src/actions/submit-quote.ts`)

### Input Schema (Zod)

```ts
export const quoteRequestSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome completo.").max(100),
  whatsapp: z
    .string()
    .transform((v) => v.replace(/\D/g, ""))
    .refine((v) => v.length === 10 || v.length === 11, {
      message: "Informe um WhatsApp válido com DDD (ex.: (17) 99999-9999).",
    }),
  serviceSlug: z.enum([
    "higienizacao-de-estofados",
    "recuperacao-de-marmore",
    "limpeza-pos-obra",
    "limpeza-box-banheiro",
    "limpeza-tapetes-cortinas",
  ]),
  location: z.string().trim().min(2, "Informe sua cidade ou bairro.").max(120),
  sourcePath: z.string().optional(),
});
```

### Output Type

```ts
export type QuoteActionResult =
  | {
      success: true;
      whatsappUrl: string;
      webhookDelivered: boolean;
    }
  | {
      success: false;
      fieldErrors: Partial<Record<"name" | "whatsapp" | "serviceSlug" | "location", string>>;
      message: string;
    };
```
