---
description: "Task list for Feature 003 â€” Brand Logo Isolation, Favicon & Schema.org"
---

# Tasks: Identidade Visual Oficial (Logo, Favicon & Schema.org)

- [X] T001 [US1] [US2] [FE] Isolar logo oficial (padrÃ£o + variante clara `.webp`) em `public/images/` e gerar `src/app/favicon.ico`, `src/app/icon.png` e `src/app/apple-icon.png` com inspeÃ§Ã£o visual
- [X] T002 [P] [US3] [SEO/GEO] Adicionar `logo` em `src/config/site.ts` e injetar `logo` (`ImageObject`) + `brand.logo` em `src/lib/schema.ts`
- [X] T003 [P] [US1] [FE] [A11Y] Atualizar `src/components/layout/StickyHeader.tsx` e `src/components/layout/Footer.tsx` com a logo oficial via `next/image` (unidades `rem`, `CLS = 0`)
- [X] T004 [QA] Atualizar testes unitÃ¡rios, componentes e E2E (`tests/unit/schema.test.ts`, `tests/components/ui-and-sections.test.tsx`, `tests/e2e/seo-geo-conversion.spec.ts`) e rodar todos os quality gates (`lint`, `type-check`, `test:coverage`, `build`, `test:e2e`)
