# Tasks: Service Pages Local SEO & Topical Authority Depth

**Input**: Design documents from `/specs/007-service-pages-local-seo-depth/`

## Phase 1: Tests First (TDD Red)

- [x] T001 [P] [US1] [SEO/GEO] [QA] Add unit tests for `buildServiceSchema` and dual city-name invariants across `SERVICES` in `tests/unit/schema.test.ts`
- [x] T002 [P] [US2] [A11Y] [QA] Add component + `vitest-axe` tests for `ServiceChecklistSection` and `ServiceComparisonSection` in `tests/components/ui-and-sections.test.tsx`
- [x] T003 [P] [US1] [US2] [QA] Add E2E assertions for `/servicos/limpeza-pos-obra` (`Service` JSON-LD, dual city naming, comparison table, expanded FAQs, axe-core) in `tests/e2e/seo-geo-conversion.spec.ts`

## Phase 2: Implementation (TDD Green)

- [x] T004 [US1] [SEO/GEO] Add `buildServiceSchema(service: ServiceItem)` to `src/lib/schema.ts`
- [x] T005 [P] [US2] [FE] [A11Y] Create RSC `src/components/sections/ServiceChecklistSection.tsx` (checklist groups + ideal profiles, `rem` only)
- [x] T006 [P] [US2] [FE] [A11Y] Create RSC `src/components/sections/ServiceComparisonSection.tsx` (accessible `<table>` with `<caption>`, `scope`, `rem` only)
- [x] T007 [US1] [US2] [SEO/GEO] Enrich all 5 services in `src/data/services.ts` with dual `"Rio Preto"` + `"São José do Rio Preto"` SEO copy, `detailedChecklist`, `comparison`, `idealProfiles`, and expanded `faqs`
- [x] T008 [US1] [US2] [FE] Integrate `buildServiceSchema`, `ServiceChecklistSection`, and `ServiceComparisonSection` into `src/app/servicos/[slug]/page.tsx`

## Phase 3: Verification & Quality Gates

- [x] T009 [QA] Run `npm run lint`, `npm run type-check`, `npm run test:coverage` (`>= 90%`), `npm run build`, and `npm run test:e2e`
- [x] T010 [QA] Verify zero `px` units in `src/` and summarize changes for user review (no git commit without authorization)
