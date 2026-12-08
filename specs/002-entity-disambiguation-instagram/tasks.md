---
description: "Task list for Feature 002 â€” DDD 17 Entity Disambiguation & Official Instagram"
---

# Tasks: DesambiguaÃ§Ã£o de Entidade DDD 17 & Instagram Oficial

- [X] T001 [P] [US1] [SEO/GEO] Expandir `src/config/site.ts` e `.env.example` com `legalName`, `alternateNames`, `geo` e `social` (`instagramUrl`, `instagramHandle`, `googleBusinessProfileUrl`, `facebookUrl`, `sameAs`)
- [X] T002 [P] [US1] [SEO/GEO] Atualizar `src/lib/schema.ts` adicionando `sameAs`, `alternateName`, `brand`, `geo`, `knowsAbout` em `buildBusinessSchema` e criar `buildWebsiteSchema`
- [X] T003 [P] [US1] [SEO/GEO] Atualizar `src/lib/llms.ts` com a seÃ§Ã£o de Identidade Oficial e DesambiguaÃ§Ã£o Regional (DDD 17) citando `@bgclean_limpezaespecializada`
- [X] T004 [P] [US2] [SEO/GEO] Adicionar pergunta oficial de desambiguaÃ§Ã£o do Instagram (40â€“60 palavras) em `HOME_FAQS` em `src/data/services.ts`
- [X] T005 [US2] [SEO/GEO] [FE] Adicionar `<link rel="me">` e `WebSite` JSON-LD em `src/app/layout.tsx`
- [X] T006 [P] [US2] [FE] [A11Y] Adicionar link oficial `@bgclean_limpezaespecializada` (`rel="me noopener noreferrer"`) no `Footer` (`src/components/layout/Footer.tsx`) e na seÃ§Ã£o `BeforeAfterShowcase` (`src/components/sections/BeforeAfterShowcase.tsx`) usando apenas `rem`
- [X] T007 [QA] Atualizar testes unitÃ¡rios, componentes e Playwright E2E (`tests/unit/schema.test.ts`, `tests/unit/seo-routes.test.ts`, `tests/components/ui-and-sections.test.tsx`, `tests/e2e/seo-geo-conversion.spec.ts`) e rodar todos os quality gates (`lint`, `type-check`, `test:coverage`, `build`, `test:e2e`)
