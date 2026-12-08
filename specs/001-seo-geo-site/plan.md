# Implementation Plan: Plataforma Web BGClean (SEO Local DDD 17, GEO & Conversão)

**Branch**: `001-seo-geo-site` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-seo-geo-site/spec.md`, Constitution `.specify/memory/constitution.md`, diretrizes em `docs/` e projeto Stitch `projects/8308930148891573321`.

---

## Summary

Construir a aplicação web institucional e de geração de leads da **BGClean** usando **Next.js (App Router)** com foco em renderização **Server-Side (React Server Components + SSG/ISR via `generateStaticParams`)**, otimização máxima para **SEO Local (DDD 17)** e **GEO (LLMs)**, fidelidade visual ao Design System e às 6 telas do projeto Stitch `projects/8308930148891573321`, e conversão via WhatsApp + Next.js Server Action com validação Zod e webhook opcional.

---

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode) / Node.js 22.14.0

**Primary Dependencies**:
- `next` (App Router, latest stable 15.x/16.x)
- `react` & `react-dom`
- `tailwindcss` + `@tailwindcss/postcss` (configurado com os tokens exatos do Stitch Design System)
- `zod` (validação server-side da Server Action de orçamento)
- `lucide-react` (ícones técnicos leves em SVG, sem fonte externa bloqueante)
- `sharp` (otimização de imagens `.webp` no build/servidor pelo `next/image` e script de conversão dos assets do Stitch)

**Storage**: N/A (MVP sem banco de dados; catálogo tipado em `src/data/*` e `src/config/site.ts`; webhook opcional via `LEAD_WEBHOOK_URL`)

**Testing**:
- `vitest` + testes unitários/contrato para: gerador de URL WhatsApp, geradores de JSON-LD (`HomeAndConstructionBusiness`, `FAQPage`, `BreadcrumbList`), validação Zod da Server Action de orçamento, consistência de rotas (`services` x `cities` x `sitemap` x `llms.txt`)
- Validação de build estático (`npm run build`) + verificação automatizada de rotas SSR/SSG e cabeçalhos/metadados

**Target Platform**: Web (Mobile-First, Desktop `max-w-[1280px]`, hospedagem compatível com Node.js / Vercel)

**Project Type**: Web Application (Next.js App Router Monolith — Server Components + Server Actions + Metadata Routes)

**Performance Goals**: `LCP < 2.5s`, `CLS = 0`, `INP < 200ms`, SEO >= 95, Accessibility >= 95

**Constraints**:
- 100% do conteúdo crítico (headings, textos técnicos, FAQ, breadcrumbs, JSON-LD) renderizado no HTML SSR/SSG
- Contraste WCAG AA em todos os pares cor/texto (`whatsapp-emerald: #10B981` + `on-whatsapp-emerald: #002113`; `hygiene-cyan-text: #006398` sobre branco)
- Respostas de FAQ entre 40 e 60 palavras, sincronizadas 1:1 com `FAQPage` JSON-LD
- Nomenclatura estrita de arquivos de imagem `.webp` (serviço + cidade) em `public/images/`

**Scale/Scope**: 13 rotas públicas estáticas (`/` + 5 serviços + 7 cidades) + 3 rotas técnicas (`/sitemap.xml`, `/robots.txt`, `/llms.txt`) + 1 Server Action de orçamento

---

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio da Constitution | Status | Como o Plano Atende |
|---|---|---|
| **I. Server-Side First & SEO/GEO-Native** | ✅ PASS | App Router RSC + `generateStaticParams` em `/servicos/[slug]` e `/atendimento/[cidade]`; `'use client'` restrito a Header mobile, BeforeAfterSlider, FaqAccordion (conteúdo no DOM SSR) e QuoteForm. |
| **II. SEO Local (DDD 17) & Silos Sem Canibalização** | ✅ PASS | 1 Home + 5 rotas `/servicos/[slug]` + 7 rotas `/atendimento/[cidade]` (incluindo `cedral`), cada uma com `generateMetadata` único, canonical e internal linking cruzado. |
| **III. GEO / LLMs & Dados Estruturados** | ✅ PASS | Componente `JsonLd` server-side para `HomeAndConstructionBusiness`, `FAQPage` e `BreadcrumbList`; `src/app/robots.ts` liberando `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`; `src/app/sitemap.ts` com prioridades 1.0/0.9/0.8; `/llms.txt` sincronizado com `siteConfig`. |
| **IV. Core Web Vitals, Semântica HTML5 & Mídia SEO** | ✅ PASS | `next/font/google` (`Plus Jakarta Sans` + `Inter`, `display: 'swap'`), `next/image` com `.webp` local + dimensões explícitas (`CLS = 0`), landmarks HTML5 e 1 `<h1>` por rota. |
| **V. Fidelidade ao Stitch & CRO** | ✅ PASS | Tokens de cor, tipografia, espaçamento e raio extraídos diretamente de `CleanPro Especializada - Design System` no Stitch; 6 telas baixadas como referência na implementação; `buildWhatsAppUrl` dinâmico em todos os CTAs. |
| **VI. Configuração Centralizada & Simplicidade** | ✅ PASS | `src/config/site.ts` + `.env.example` como única fonte da verdade; Server Action + Zod + `LEAD_WEBHOOK_URL` opcional sem banco de dados. |

---

## Project Structure

### Documentation (this feature)

```text
specs/001-seo-geo-site/
├── spec.md              # Feature specification (User Stories P1/P2, FRs, SCs)
├── plan.md              # This file (Architecture, Stack, Constitution Check)
├── data-model.md        # Typed entities & validation contracts
└── tasks.md             # Phased, parallelizable implementation checklist
```

### Source Code (repository root)

```text
c:\my_development\bgclean\
├── docs/                                  # Diretrizes de negócio, Design System, SEO/GEO e llms.txt
├── public/
│   ├── images/                            # Assets .webp otimizados extraídos do Stitch com nomes SEO
│   │   ├── hero-limpeza-tecnica-sao-jose-do-rio-preto.webp
│   │   ├── antes-depois-polimento-marmore-sao-jose-do-rio-preto.webp
│   │   ├── higienizacao-sofa-linho-sao-jose-do-rio-preto.webp
│   │   ├── limpeza-pos-obra-sao-jose-do-rio-preto.webp
│   │   ├── recuperacao-box-banheiro-sao-jose-do-rio-preto.webp
│   │   └── limpeza-tapetes-cortinas-sao-jose-do-rio-preto.webp
│   └── llms.txt                           # Espelho estático (ou gerado em sincronia com src/app/llms.txt/route.ts)
├── src/
│   ├── app/
│   │   ├── layout.tsx                     # RootLayout: Plus Jakarta Sans + Inter, Metadata base, Header + Footer + FloatingWhatsApp
│   │   ├── globals.css                    # Tailwind CSS + tokens de cor/tipografia/raio/motion do Stitch
│   │   ├── page.tsx                       # Home (/) — 9 seções obrigatórias + JSON-LD Home & FAQPage
│   │   ├── not-found.tsx                  # Página 404 amigável com links para serviços e Home
│   │   ├── robots.ts                      # Metadata Route /robots.txt (Googlebot + GPTBot/OAI-SearchBot/PerplexityBot/Google-Extended)
│   │   ├── sitemap.ts                     # Metadata Route /sitemap.xml (1.0 Home, 0.9 Serviços, 0.8 Cidades)
│   │   ├── llms.txt/
│   │   │   └── route.ts                   # Route Handler dinâmico/estático servindo /llms.txt sincronizado com siteConfig/services/cities
│   │   ├── servicos/
│   │   │   └── [slug]/
│   │   │       └── page.tsx               # SSG via generateStaticParams para os 5 serviços + JSON-LD (Business, FAQ, Breadcrumb)
│   │   └── atendimento/
│   │       └── [cidade]/
│   │           └── page.tsx               # SSG via generateStaticParams para as 7 cidades DDD 17 + JSON-LD (Business, FAQ, Breadcrumb)
│   ├── actions/
│   │   └── submit-quote.ts                # Server Action ('use server'): validação Zod + webhook opcional + retorno da URL WhatsApp
│   ├── components/
│   │   ├── layout/
│   │   │   ├── StickyHeader.tsx           # Logo, âncoras, CTA WhatsApp e menu mobile acessível
│   │   │   ├── Footer.tsx                 # Dados da empresa, internal linking de serviços e 7 cidades, horário e telefone
│   │   │   └── FloatingWhatsApp.tsx       # Botão flutuante mobile fixo no rodapé
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx            # Layout dividido, badge DDD 17, H1, CTAs, Trust Indicators
│   │   │   ├── ServicesGrid.tsx           # 5 cards (3 + 2 centralizados no desktop) com link para /servicos/[slug]
│   │   │   ├── BeforeAfterShowcase.tsx    # Slider interativo Antes/Depois (client island leve, CLS = 0)
│   │   │   ├── DifferentialsBar.tsx       # Barra 4 colunas (Equipamentos, Produtos ANVISA, Proteção, Orçamento)
│   │   │   ├── TestimonialsSection.tsx    # 3 cards com 5 estrelas e bairros/condomínios de referência
│   │   │   ├── FaqAccordion.tsx           # Acordeão semântico (<details> ou ARIA) com texto presente no HTML SSR
│   │   │   └── QuoteFormSection.tsx       # Container #0F172A + formulário com máscara (17) 99999-9999 + Server Action
│   │   ├── seo/
│   │   │   ├── JsonLd.tsx                 # Renderização segura de <script type="application/ld+json">
│   │   │   └── Breadcrumbs.tsx            # Breadcrumb visual sincronizado com BreadcrumbList JSON-LD
│   │   └── ui/
│   │       └── Button.tsx                 # Variantes primary (whatsapp-emerald), secondary (outlined), icon
│   ├── config/
│   │   └── site.ts                        # Single source of truth da marca BGClean + variáveis de ambiente
│   ├── data/
│   │   ├── services.ts                    # Catálogo tipado dos 5 serviços (copy técnico, etapas, FAQs 40-60 palavras, SEO)
│   │   ├── cities.ts                      # Catálogo tipado das 7 cidades DDD 17 (copy regionalizado único, bairros, FAQs)
│   │   ├── testimonials.ts                # Depoimentos localizados (Damha, Quinta do Golfe, Georgina, etc.)
│   │   └── before-after.ts                # Casos Antes/Depois (mármore, estofado, box)
│   └── lib/
│       ├── whatsapp.ts                    # buildWhatsAppUrl(service?, city?, customData?)
│       ├── schema.ts                      # Geradores tipados: buildBusinessSchema, buildFaqSchema, buildBreadcrumbSchema
│       ├── llms.ts                        # Gerador do conteúdo Markdown do /llms.txt a partir de siteConfig/services/cities
│       └── validation.ts                  # Schema Zod compartilhado + sanitização/máscara de telefone DDD 17
├── tests/
│   └── unit/
│       ├── whatsapp.test.ts               # Testes de geração de mensagem dinâmica
│       ├── schema.test.ts                 # Validação dos objetos JSON-LD e sincronia FAQ
│       ├── validation.test.ts             # Testes do schema Zod e Server Action (com e sem webhook)
│       └── seo-routes.test.ts             # Consistência entre services, cities, sitemap e llms.txt
├── .env.example                           # Variáveis documentadas (NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_WHATSAPP_NUMBER, LEAD_WEBHOOK_URL)
├── next.config.ts                         # Configuração de imagens (avif/webp), headers de segurança e cache
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

**Structure Decision**: Monólito Next.js App Router (`src/`) com separação clara entre camada de dados tipados (`src/config`, `src/data`), utilitários puros testáveis (`src/lib`), Server Actions (`src/actions`), componentes de UI/seções (`src/components`) e rotas estáticas/metadados (`src/app`). Para `/llms.txt`, utilizamos um Route Handler estático (`src/app/llms.txt/route.ts` com `export const dynamic = 'force-static'`) para que o conteúdo seja sempre gerado a partir de `src/config/site.ts`, `src/data/services.ts` e `src/data/cities.ts` sem risco de dessincronização ao trocar o nome da empresa ou telefone.

---

## Key Architectural Decisions

1. **Extração Fiel do Stitch na Fase de Implementação**:
   - Na fase de Setup/Implementação, baixaremos o HTML e assets das 6 telas do projeto Stitch `projects/8308930148891573321` via `StitchMCP:get_screen` / `download_file` para referência direta dos blocos, proporções e imagens, convertendo as imagens para `.webp` local em `public/images/` com os nomes SEO obrigatórios.
2. **FAQ SSR-Friendly para GEO e Googlebot**:
   - O componente `FaqAccordion` usará `<details>` / `<summary>` nativos estilizados (ou estado controlado com conteúdo sempre presente no DOM inicial) para garantir que 100% das perguntas e respostas (40–60 palavras) sejam legíveis no HTML bruto entregue pelo servidor.
3. **Resiliência do Webhook no Formulário de Orçamento**:
   - A Server Action `submitQuoteAction` validará o payload com Zod, fará `fetch(process.env.LEAD_WEBHOOK_URL, { method: 'POST', signal: AbortSignal.timeout(3000), ... })` dentro de `try/catch` (sem falhar a conversão em caso de erro externo) e retornará `{ success: true, whatsappUrl }` para abertura imediata do WhatsApp.

---

## Complexity Tracking

Nenhuma violação à Constitution identificada. A arquitetura segue estritamente YAGNI (sem banco de dados, sem CMS externo, sem estado global complexo).
