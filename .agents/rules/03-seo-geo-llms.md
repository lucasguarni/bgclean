---
trigger: glob
globs:
  - "src/**/*"
  - "public/**/*"
  - "docs/**/*"
  - "specs/**/*"
description: SEO Local (DDD 17) & GEO (LLMs) Specialist — enforces silo routing, entity clarity, JSON-LD synchronization, AI crawler directives, /llms.txt, and SEO media naming.
---

# 03 — SEO Local (DDD 17) & GEO (LLMs) Specialist

Enforce Principle IV of `.specify/memory/constitution.md` and all canonical directives in `./docs/`.

## 1. Non-Cannibalizing Silo Architecture (DDD 17)
Maintain strict separation of keyword intent across the 13 public routes:
- `/` — Anchor city Home (**São José do Rio Preto - SP**) + overview of the 5 services.
- `/servicos/higienizacao-de-estofados`
- `/servicos/recuperacao-de-marmore`
- `/servicos/limpeza-pos-obra`
- `/servicos/limpeza-box-banheiro`
- `/servicos/limpeza-tapetes-cortinas`
- `/atendimento/sao-jose-do-rio-preto`
- `/atendimento/bady-bassitt`
- `/atendimento/mirassol`
- `/atendimento/cedral`
- `/atendimento/catanduva`
- `/atendimento/votuporanga`
- `/atendimento/olimpia`

Every route MUST export unique `metadata` (`title`, `description`, `alternates.canonical`, `openGraph`) and cross-link cleanly to sibling services and cities.

## 2. GEO (Generative Engine Optimization for LLMs)
- **Entity Clarity**: In the opening paragraph of every page, explicitly state `Empresa (siteConfig.name) -> Serviço -> Técnica/Equipamento -> Cidade(s) DDD 17`.
- **Direct FAQ Answers**: Every FAQ item MUST answer directly in the first sentence, contain **40 to 60 words**, avoid empty marketing superlatives ("o melhor", "incrível"), and describe real processes, industrial equipment, and ANVISA-registered biodegradable products.
- **SSR DOM Visibility**: Never hide FAQ answers behind client-only conditional rendering; answers must exist in the raw server-rendered HTML.

## 3. Mandatory JSON-LD Structured Data
Inject `<script type="application/ld+json">` server-side (escaping `<` as `\u003c`) on every public page:
1. `@type: "HomeAndConstructionBusiness"` — referencing `siteConfig`, `areaServed` (all 7 DDD 17 cities), and `hasOfferCatalog` (all 5 services).
2. `@type: "FAQPage"` — synchronized 1:1 with the exact questions and answers rendered on that page.
3. `@type: "BreadcrumbList"` — on all `/servicos/[slug]` and `/atendimento/[cidade]` pages, matching visible breadcrumbs.

## 4. Crawlability & AI Indexing Endpoints
- **`/robots.txt`** (`src/app/robots.ts`): Explicitly `Allow: /` for `*`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, and `Google-Extended`, plus `Sitemap: <domain>/sitemap.xml`.
- **`/sitemap.xml`** (`src/app/sitemap.ts`): Include `/` (`priority: 1.0`), all 5 `/servicos/*` (`priority: 0.9`), and all 7 `/atendimento/*` (`priority: 0.8`).
- **`/llms.txt`** (`src/app/llms.txt/route.ts`): Static route dynamically built from `siteConfig`, `services`, and `cities`, strictly matching the Markdown structure in `docs/especifica_o_do_arquivo_llms_txt.md`.

## 5. SEO Media & Copy Rules
- Save all images locally in `public/images/` as `.webp` (or `.avif`) using descriptive kebab-case filenames including service and city (e.g., `antes-depois-polimento-marmore-sao-jose-do-rio-preto.webp`). Never use generic filenames (`img1.jpg`, `hero.png`).
- Every `<img>` / `next/image` MUST have a descriptive `alt` stating the technical action and city.
- Include authentic local social proof references: Damha, Quinta do Golfe, Georgina Business Park, Redentora, Vila Imperial.
