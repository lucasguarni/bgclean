# Implementation Plan: Service Pages Local SEO & Topical Authority Depth

**Branch**: `007-service-pages-local-seo-depth` | **Date**: 2026-12-16 | **Spec**: [spec.md](./spec.md)

## Summary

Enrich all 5 service silo pages (`/servicos/[slug]`, led by `/servicos/limpeza-pos-obra`) with high-utility decision-support sections (technical checklist by area/surface, accessible technical-vs-common comparison table, ideal property/client profiles, expanded high-intent FAQs), natural dual city-name targeting (`"Rio Preto"` + `"São José do Rio Preto"`), and a dedicated `@type: "Service"` JSON-LD schema — all as 100% React Server Components preserving PageSpeed 100 and WCAG 2.2 AA.

## Technical Context

**Language/Version**: TypeScript 5.x (strict), Next.js 15 App Router, React 19  
**Primary Dependencies**: Tailwind CSS, `lucide-react`  
**Storage**: Static typed TypeScript data (`src/data/services.ts`)  
**Testing**: Vitest + React Testing Library + `vitest-axe` (`>= 90%` coverage), Playwright + `@axe-core/playwright`  
**Target Platform**: Vercel (`gru1` — São Paulo), 100% SSG pre-rendered  
**Performance Goals**: Zero additional client JS, preserve 100/100 PageSpeed, zero `px` units in `src/`  
**Constraints**: Preserve existing URL slugs, zero keyword stuffing, zero eyebrow `<p>` labels above `<h2>`, WCAG 2.2 AA compliance.

## Constitution Check

- **Principle I (SDD First)**: Complete Spec-Kit 007 artifact set authored prior to implementation. ✅
- **Principle II (RSC & SOLID)**: New UI sections (`ServiceChecklistSection`, `ServiceComparisonSection`) are pure RSCs with focused single responsibilities. ✅
- **Principle III (Type Safety)**: Strict TypeScript interfaces (`ServiceChecklistGroup`, `ServiceComparisonRow`, `ServiceProfileItem`), zero `any`. ✅
- **Principle IV (SEO Local DDD 17 & GEO)**: Strengthens local entity relevance (`São José do Rio Preto` + `Rio Preto`), topical authority, and structured `Service` JSON-LD. ✅
- **Principle V (Design System & UX)**: Reuses existing `navy-authority`, `hygiene-cyan`, `surface`, `surface-subtle`, `outline-subtle` tokens and `rem` sizing only. ✅
- **Principle VI (WCAG 2.2 AA)**: Accessible `<table>` with `<caption>`, `scope="col"`, `scope="row"`, sequential headings, high contrast, responsive `overflow-x-auto`. ✅
- **Principle VII (TDD & >= 90% Coverage)**: Unit, component (`vitest-axe`), and Playwright E2E tests added before implementation. ✅
- **Principle VIII (Security & Privacy)**: Static data only; JSON-LD escaped via `serializeJsonLd`. ✅
- **Principle IX (Performance)**: 0 KB added to client JS bundle; SSG pre-rendered. ✅
- **Principle X (Traceability)**: All requirements mapped to files and tests. ✅
- **Principle XI (Git Safety)**: No git commit/push without explicit user authorization. ✅

## Project Structure

```text
specs/007-service-pages-local-seo-depth/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── service-seo-content-contract.md
├── checklists/
│   └── requirements.md
└── tasks.md

src/
├── data/
│   └── services.ts                                  # Enriched data + dual city naming + checklists/comparisons/profiles/FAQs
├── lib/
│   └── schema.ts                                    # Added buildServiceSchema(service)
├── components/sections/
│   ├── ServiceChecklistSection.tsx                  # NEW RSC: Detailed technical checklist + ideal property profiles
│   └── ServiceComparisonSection.tsx                 # NEW RSC: Accessible technical vs. common comparison table
└── app/servicos/[slug]/
    └── page.tsx                                     # Renders Service JSON-LD + new RSC sections

tests/
├── unit/
│   └── schema.test.ts                               # Unit tests for buildServiceSchema
├── components/
│   └── ui-and-sections.test.tsx                     # Component + axe tests for new sections
└── e2e/
    └── seo-geo-conversion.spec.ts                   # E2E assertions for /servicos/limpeza-pos-obra SEO & WCAG
```

## Complexity Tracking

No constitution violations or architectural exceptions.
