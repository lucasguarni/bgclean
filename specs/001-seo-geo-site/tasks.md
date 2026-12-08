---
description: "Task list for BGClean Next.js Server-Side SEO & GEO Platform (Constitution v2.0.0 compliant)"
---

# Tasks: Plataforma Web BGClean (SEO Local DDD 17, GEO & ConversÃ£o)

**Input**: Design documents from `/specs/001-seo-geo-site/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/`, `checklists/requirements.md`, `.specify/memory/constitution.md`, `docs/*`, Stitch Project `projects/8308930148891573321`

**Organization**: Tasks agrupadas por fase e User Story com tags `[FE]`, `[SEO/GEO]`, `[A11Y]`, `[QA]` e abordagem TDD (>= 90% coverage + Playwright E2E).

## Format: `[ID] [P?] [Story] [Tag] Description`

- **[P]**: Pode rodar em paralelo (arquivos distintos, sem dependÃªncia bloqueante)
- **[Story]**: User Story atendida (`US1`..`US5`)
- **[Tag]**: `[FE]`, `[SEO/GEO]`, `[A11Y]`, `[QA]`

---

## Phase 1: Setup (Shared Infrastructure & Stitch Assets)

**Purpose**: Inicializar o projeto Next.js App Router, TypeScript strict, Tailwind CSS, Vitest (>= 90% coverage), Playwright, ESLint e extrair assets `.webp` do Stitch.

- [X] T001 [FE] Inicializar projeto Next.js (App Router, TypeScript strict, Tailwind CSS, ESLint) na raiz preservando `docs/`, `.specify/`, `.agents/` e `specs/`
- [X] T002 [QA] Instalar dependÃªncias de runtime e testes (`zod`, `lucide-react`, `sharp`, `vitest`, `@vitest/coverage-v8`, `@testing-library/react`, `@testing-library/user-event`, `jsdom`, `vitest-axe`, `@playwright/test`, `@axe-core/playwright`) e configurar `vitest.config.ts` (threshold 90% em statements/branches/functions/lines), `playwright.config.ts` e scripts `type-check`, `lint`, `test:coverage`, `test:e2e` em `package.json`
- [X] T003 [P] [SEO/GEO] Configurar `next.config.ts` com `images.formats: ['image/avif', 'image/webp']` e headers de seguranÃ§a (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`)
- [X] T004 [P] [FE] Criar `.env.example` documentando `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_BRAND_NAME` e `LEAD_WEBHOOK_URL`
- [X] T005 [P] [SEO/GEO] Inspecionar as 6 telas do projeto Stitch `projects/8308930148891573321` via `StitchMCP:get_screen` e salvar/otimizar as imagens em `.webp` dentro de `public/images/` com nomes SEO descritivos (serviÃ§o + cidade)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestrutura compartilhada obrigatÃ³ria (tokens do Stitch, `site.ts`, catÃ¡logos tipados, testes unitÃ¡rios TDD de utilitÃ¡rios core e layout raiz).

**âš ï¸ CRITICAL**: Nenhuma User Story deve iniciar antes da conclusÃ£o desta fase.

- [X] T006 [FE] Configurar tokens exatos do Design System do Stitch (cores WCAG AA, escala tipogrÃ¡fica `Plus Jakarta Sans` + `Inter`, espaÃ§amento `8px`, raios `6/12/16/24/9999px` e `prefers-reduced-motion`) em `src/app/globals.css`
- [X] T007 [P] [FE] Implementar `SiteConfig` centralizado com placeholders da BGClean e suporte a `.env` em `src/config/site.ts`
- [X] T008 [P] [SEO/GEO] Criar catÃ¡logo tipado dos 5 serviÃ§os (processo tÃ©cnico, benefÃ­cios, imagens `.webp`, FAQs de 40â€“60 palavras e metadados SEO) em `src/data/services.ts`
- [X] T009 [P] [SEO/GEO] Criar catÃ¡logo tipado das 7 cidades DDD 17 (`sao-jose-do-rio-preto`, `bady-bassitt`, `mirassol`, `cedral`, `catanduva`, `votuporanga`, `olimpia`) com copy regionalizado Ãºnico em `src/data/cities.ts`
- [X] T010 [P] [FE] Criar dados de casos Antes/Depois e depoimentos localizados (Damha, Quinta do Golfe, Georgina Business Park, Redentora, Vila Imperial) em `src/data/before-after.ts` e `src/data/testimonials.ts`
- [X] T011 [P] [QA] Escrever testes unitÃ¡rios TDD para `buildWhatsAppUrl` e geradores JSON-LD (`HomeAndConstructionBusiness`, `FAQPage`, `BreadcrumbList`, escape `\u003c`) em `tests/unit/whatsapp.test.ts` e `tests/unit/schema.test.ts`
- [X] T012 [P] [SEO/GEO] Implementar `src/lib/whatsapp.ts`, `src/lib/schema.ts` e componente `src/components/seo/JsonLd.tsx` fazendo os testes de T011 passarem
- [X] T013 [P] [A11Y] Implementar `src/components/ui/Button.tsx` (variantes `whatsapp-emerald` com texto `#002113`, `secondary`, `icon`, foco `:focus-visible` e alvo >= 44px)
- [X] T014 [FE] [A11Y] Implementar `StickyHeader` (com menu mobile acessÃ­vel, focus trap e fechamento via `Escape`), `Footer` (internal linking 5 serviÃ§os + 7 cidades) e `FloatingWhatsApp` em `src/components/layout/`
- [X] T015 [FE] [SEO/GEO] Configurar `src/app/layout.tsx` (`next/font/google` `Plus Jakarta Sans` + `Inter` com `display: "swap"`, `metadataBase`, `lang="pt-BR"`, landmarks HTML5) e `src/app/not-found.tsx`

**Checkpoint**: FundaÃ§Ã£o pronta â€” User Stories podem avanÃ§ar com TDD.

---

## Phase 3: User Story 1 - Landing Page Principal de Alta ConversÃ£o e SEO Local (Priority: P1) ðŸŽ¯ MVP

**Goal**: Entregar a Home (`/`) 100% server-rendered com as 9 seÃ§Ãµes obrigatÃ³rias fiÃ©is ao Stitch.

**Independent Test**: Acessar `/` em desktop/mobile, validar HTML SSR (1 `<h1>`, FAQ no DOM), slider Antes/Depois acessÃ­vel por teclado e CTAs WhatsApp.

- [X] T016 [P] [US1] [QA] Escrever testes de componente e acessibilidade (`vitest-axe`) para `BeforeAfterShowcase` e `FaqAccordion` em `tests/components/before-after.test.tsx` e `tests/components/faq-accordion.test.tsx`
- [X] T017 [P] [US1] [FE] Implementar `HeroSection` (layout dividido, badge DDD 17, `<h1>`, subheadline, 2 CTAs, Trust Indicators) em `src/components/sections/HeroSection.tsx`
- [X] T018 [P] [US1] [FE] Implementar `ServicesGrid` (5 cards responsivos 3 + 2 centralizados com link `"Saiba mais"` para `/servicos/[slug]`) em `src/components/sections/ServicesGrid.tsx`
- [X] T019 [P] [US1] [A11Y] Implementar `BeforeAfterShowcase` (slider interativo mouse/toque/setas do teclado, `CLS = 0`) em `src/components/sections/BeforeAfterShowcase.tsx`
- [X] T020 [P] [US1] [FE] Implementar `DifferentialsBar` (4 colunas) e `TestimonialsSection` (3 cards 5 estrelas com bairros/condomÃ­nios) em `src/components/sections/DifferentialsBar.tsx` e `src/components/sections/TestimonialsSection.tsx`
- [X] T021 [P] [US1] [SEO/GEO] [A11Y] Implementar `FaqAccordion` semÃ¢ntico (`<details>/<summary>` com texto no DOM SSR) em `src/components/sections/FaqAccordion.tsx`
- [X] T022 [US1] [SEO/GEO] Montar `src/app/page.tsx` integrando todas as 9 seÃ§Ãµes, `metadata` Ãºnico de SÃ£o JosÃ© do Rio Preto e JSON-LD (`HomeAndConstructionBusiness` + `FAQPage`)

**Checkpoint**: Home (`/`) completa e validÃ¡vel como MVP.

---

## Phase 4: User Story 2 - PÃ¡ginas Dedicadas dos 5 ServiÃ§os Especializados (Priority: P1)

**Goal**: Entregar as 5 rotas estÃ¡ticas `/servicos/[slug]` fiÃ©is Ã s 5 telas de detalhes do Stitch.

**Independent Test**: Acessar todas as 5 rotas `/servicos/*` e validar SSG, `<h1>` Ãºnico, `BreadcrumbList`, `FAQPage` e WhatsApp contextualizado.

- [X] T023 [P] [US2] [SEO/GEO] [A11Y] Implementar `Breadcrumbs` visual (`<nav aria-label="Breadcrumb">`) sincronizado com `BreadcrumbList` em `src/components/seo/Breadcrumbs.tsx`
- [X] T024 [US2] [FE] [SEO/GEO] Implementar `src/app/servicos/[slug]/page.tsx` com `generateStaticParams` (5 slugs), `generateMetadata`, layout fiel Ã s 5 telas do Stitch, 1Âº parÃ¡grafo GEO, etapas tÃ©cnicas, internal linking, FAQ especÃ­fico, formulÃ¡rio prÃ©-selecionado e JSON-LD completo

**Checkpoint**: 5 pÃ¡ginas de serviÃ§os funcionando via SSG.

---

## Phase 5: User Story 4 - Infraestrutura de SEO TÃ©cnico, GEO/LLMs e Dados Estruturados (Priority: P1)

**Goal**: Garantir rastreabilidade total para buscadores e crawlers de IA (`/robots.txt`, `/sitemap.xml`, `/llms.txt`).

**Independent Test**: Consultar `/robots.txt`, `/sitemap.xml` e `/llms.txt` e rodar testes unitÃ¡rios de consistÃªncia.

- [X] T025 [P] [US4] [QA] Escrever testes unitÃ¡rios TDD para `robots.ts`, `sitemap.ts` e `buildLlmsTxt` em `tests/unit/seo-routes.test.ts`
- [X] T026 [P] [US4] [SEO/GEO] Implementar `src/app/robots.ts` (liberando `*`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`) e `src/app/sitemap.ts` (13 URLs com prioridades 1.0/0.9/0.8)
- [X] T027 [P] [US4] [SEO/GEO] Implementar `src/lib/llms.ts` e Route Handler estÃ¡tico `src/app/llms.txt/route.ts` conforme `docs/especifica_o_do_arquivo_llms_txt.md`

**Checkpoint**: Camada tÃ©cnica de SEO e GEO validada por testes.

---

## Phase 6: User Story 3 - Silos Locais de Atendimento para as 7 Cidades do DDD 17 (Priority: P2)

**Goal**: Entregar as 7 rotas estÃ¡ticas `/atendimento/[cidade]` (incluindo Cedral) com conteÃºdo regionalizado Ãºnico.

**Independent Test**: Acessar todas as 7 rotas `/atendimento/*` verificando copy Ãºnico, `<h1>` localizado, `BreadcrumbList` e WhatsApp com a cidade.

- [X] T028 [US3] [FE] [SEO/GEO] Implementar `src/app/atendimento/[cidade]/page.tsx` com `generateStaticParams` (7 cidades), `generateMetadata` Ãºnico, 1Âº parÃ¡grafo GEO, grade dos 5 serviÃ§os, prova social local, FAQ local, formulÃ¡rio prÃ©-preenchido com a cidade e JSON-LD completo

**Checkpoint**: Cobertura completa dos 7 silos locais DDD 17.

---

## Phase 7: User Story 5 - FormulÃ¡rio de OrÃ§amento RÃ¡pido Server-Side (CRO) (Priority: P2)

**Goal**: Entregar validaÃ§Ã£o Zod server-side, mÃ¡scara `(17) 99999-9999`, disparo resiliente de `LEAD_WEBHOOK_URL` e abertura do WhatsApp com os 4 estados de UI.

**Independent Test**: Testar validaÃ§Ã£o, erro de webhook e conversÃ£o via Vitest + React Testing Library + Playwright.

- [X] T029 [P] [US5] [QA] Escrever testes TDD para `quoteRequestSchema`, mÃ¡scara telefÃ´nica, `submitQuoteAction` (sucesso, erro de validaÃ§Ã£o, timeout/falha de webhook) e `QuoteFormSection` (`vitest-axe` + estados Loading/Error/Success) em `tests/unit/validation.test.ts` e `tests/components/quote-form.test.tsx`
- [X] T030 [P] [US5] [FE] Implementar `src/lib/validation.ts` (Zod schema + mÃ¡scara `(17) 99999-9999`) e Server Action `src/actions/submit-quote.ts` (timeout 3s em `LEAD_WEBHOOK_URL` sem bloquear conversÃ£o)
- [X] T031 [US5] [FE] [A11Y] Implementar `src/components/sections/QuoteFormSection.tsx` (container `#0F172A`, `id`/`htmlFor`, `aria-describedby`, `aria-invalid`, `aria-live`, 4 estados de UI, `defaultService` e `defaultCity`)

**Checkpoint**: Fluxo CRO completo integrado na Home, ServiÃ§os e Cidades.

---

## Phase 8: Polish, E2E & Constitution Quality Gates

**Purpose**: Executar todos os gates obrigatÃ³rios da Constitution v2.0.0 antes de solicitar aprovaÃ§Ã£o para commit.

- [X] T032 [P] [QA] [A11Y] Escrever suÃ­te Playwright E2E + `@axe-core/playwright` cobrindo Home, serviÃ§os, cidades, slider Antes/Depois, FAQ, formulÃ¡rio de orÃ§amento e endpoints `/robots.txt`, `/sitemap.xml`, `/llms.txt` em `tests/e2e/seo-geo-conversion.spec.ts`
- [X] T033 [QA] Executar `npm run lint` e `npm run type-check` garantindo zero erros
- [X] T034 [QA] Executar `npm run test:coverage` garantindo `>= 90%` em statements, branches, functions e lines
- [X] T035 [QA] [SEO/GEO] Executar `npm run build` e `npm run test:e2e` validando todas as 13 rotas pÃºblicas + endpoints tÃ©cnicos + Core Web Vitals e marcar `specs/001-seo-geo-site/checklists/requirements.md`
