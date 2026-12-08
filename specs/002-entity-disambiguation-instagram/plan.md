# Implementation Plan: Desambiguação de Entidade DDD 17 & Instagram Oficial

**Branch**: `002-entity-disambiguation-instagram` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

## Summary
Enriquecer o grafo de entidade da **BGClean Limpeza Especializada (DDD 17)** em `src/config/site.ts`, JSON-LD (`HomeAndConstructionBusiness` + `WebSite`), `/llms.txt`, `<head>` (`rel="me"`), `HOME_FAQS`, `Footer` e `BeforeAfterShowcase` para vincular de forma inequívoca o Instagram oficial `https://www.instagram.com/bgclean_limpezaespecializada` em buscas regionais no Google e LLMs.

## Technical Context
- **Language/Version**: TypeScript 5.8 (strict) / Node.js 22
- **Primary Dependencies**: Next.js 15 App Router, React 19, Tailwind CSS v4 (`rem` only), `lucide-react`, `vitest`, `@playwright/test`, `@axe-core/playwright`
- **Storage**: N/A (configuração tipada em `src/config/site.ts` + `.env.example`)
- **Testing**: Vitest (`>= 90%` coverage), `vitest-axe`, Playwright E2E + `@axe-core/playwright`
- **Performance Goals**: Zero impacto em LCP/CLS/INP (somente marcação SSR leve e links sem scripts externos)

## Constitution Check
- **Principle I (SDD First)**: ✅ PASS — `grill-me` concluído; conjunto completo de artefatos Spec-Kit presente em `specs/002-entity-disambiguation-instagram/`.
- **Principle II (RSC & SOLID)**: ✅ PASS — Sem novos Client Components; lógica pura em `site.ts`, `schema.ts` e `llms.ts`.
- **Principle III (Type Safety)**: ✅ PASS — Zero `any`, sem asserções inseguras.
- **Principle IV (SEO Local & GEO)**: ✅ PASS — Fortalece entidade `BGClean Limpeza Especializada` + DDD 17 + `@bgclean_limpezaespecializada` em JSON-LD, FAQ e `/llms.txt`.
- **Principle V (Design System & CRO)**: ✅ PASS — WhatsApp permanece único CTA `#10B981`; links do Instagram usam estilo discreto em `rem`.
- **Principle VI (WCAG 2.2 AA)**: ✅ PASS — Alvos `>= 2.75rem`, contraste AA, zero violações `axe-core`.
- **Principle VII (Testing >= 90%)**: ✅ PASS — Novos testes unitários, componentes e E2E cobrindo 100% dos novos sinais.
- **Principle VIII–XI**: ✅ PASS — Sem secrets em `NEXT_PUBLIC_*`, sem `git commit` autônomo.

## Project Structure
Alterações focadas em:
- `src/config/site.ts` & `.env.example`
- `src/lib/schema.ts` & `src/lib/llms.ts`
- `src/data/services.ts`
- `src/app/layout.tsx`
- `src/components/layout/Footer.tsx` & `src/components/sections/BeforeAfterShowcase.tsx`
- `tests/unit/schema.test.ts`, `tests/unit/seo-routes.test.ts`, `tests/components/ui-and-sections.test.tsx`, `tests/e2e/seo-geo-conversion.spec.ts`

## Complexity Tracking
Nenhuma violação à Constitution.
