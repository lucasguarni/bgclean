# Feature Specification: Service Pages Local SEO & Topical Authority Depth

**Feature Branch**: `007-service-pages-local-seo-depth`  
**Created**: 2026-12-16  
**Status**: Approved  
**Input**: User request to strengthen `/servicos/limpeza-pos-obra` and the other 4 service pages to compete organically for high-intent local queries such as `"limpeza pós obra rio preto"`, keeping both the colloquial city name (`"Rio Preto"`) and the canonical official city name (`"São José do Rio Preto"`) in a clean, white-hat, high-utility structure.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Dual City-Name Local SEO Alignment (Priority: P1)

A homeowner, architect, or business manager in São José do Rio Preto searches Google for `"limpeza pós obra rio preto"` or `"higienização de estofados rio preto"` (using either `"Rio Preto"` or `"São José do Rio Preto"`) and finds the corresponding BGClean service page with clear title, H1, meta description, and structured data that match both naming forms naturally without spam.

**Why this priority**: Local search volume strongly favors the colloquial `"Rio Preto"` variant while canonical entity resolution and Google Business Profile rely on `"São José do Rio Preto"`. Covering both cleanly maximizes local CTR and organic relevance.

**Independent Test**: Render `/servicos/limpeza-pos-obra` and inspect `<title>`, `<meta name="description">`, `<h1>`, visible copy, and `Service` JSON-LD to verify both `"Rio Preto"` and `"São José do Rio Preto"` are present naturally.

**Acceptance Scenarios**:

1. **Given** a user or crawler loads `/servicos/limpeza-pos-obra`, **When** metadata and HTML are inspected, **Then** `<title>` and `<h1>` naturally reference both `"Rio Preto"` and `"São José do Rio Preto"`, and `<meta name="description">` includes a clear value proposition and WhatsApp CTA trigger.
2. **Given** a crawler loads any of the 5 `/servicos/[slug]` pages, **When** JSON-LD scripts are parsed, **Then** a dedicated `@type: "Service"` schema is present referencing `provider`, `serviceType`, and `areaServed` with both `"São José do Rio Preto"` and `"Rio Preto"`.

---

### User Story 2 - Topical Authority & Decision-Support Content on Service Pages (Priority: P1)

A visitor evaluating whether to hire BGClean for post-construction cleaning (or any of the other 4 specialized services) reads a structured, high-utility technical breakdown: detailed room/surface checklist, an accessible comparison table (`Técnica BGClean` vs. `Limpeza Comum`), property profiles served in São José do Rio Preto and DDD 17, and expanded high-intent FAQs.

**Why this priority**: Thin service pages (~500 words) lose topical authority to older local competitors. Adding genuinely useful, structured decision-support content improves dwell time, WhatsApp conversion, Google Topical Authority, and LLM citation quality without keyword stuffing.

**Independent Test**: Render `/servicos/limpeza-pos-obra` (and all other 4 service pages) and verify the checklist groups, accessible comparison table (`<table>`, `<caption>`, `scope="col"`, `scope="row"`), property profiles, and expanded FAQs render with zero WCAG 2.2 AA violations.

**Acceptance Scenarios**:

1. **Given** a visitor opens `/servicos/limpeza-pos-obra`, **When** scrolling through the page, **Then** they see a 3-group technical checklist (pisos/porcelanatos, vidros/esquadrias/metais, cozinhas/banheiros/marcenaria), a comparison table contrasting technical post-construction cleaning vs. regular house cleaning, property types served in Rio Preto/DDD 17, and 7 high-intent FAQs.
2. **Given** a visitor opens any of the other 4 service pages, **When** scrolling through the page, **Then** they see service-specific checklist groups, a service-specific technical vs. common comparison table, ideal property/client profiles, and at least 5 high-intent FAQs.

---

### User Story 3 - Zero Regression on Performance, Accessibility & Existing SEO Contracts (Priority: P2)

All enriched sections are rendered as 100% React Server Components using design-system tokens, `rem` units only, and semantic HTML so PageSpeed (100/100), WCAG 2.2 AA (0 axe violations), and existing E2E/unit contracts remain intact.

**Why this priority**: Enriching content must never degrade Core Web Vitals, client bundle size, or accessibility compliance.

**Independent Test**: Run `npm run lint`, `npm run type-check`, `npm run test:coverage` (`>= 90%`), `npm run build`, and `npm run test:e2e` (including `@axe-core/playwright` on `/servicos/limpeza-pos-obra`).

**Acceptance Scenarios**:

1. **Given** the new checklist and comparison components are added, **When** production build and E2E tests run, **Then** zero client-side JavaScript is added for those sections, all 132 static routes pre-render cleanly, and axe-core reports 0 violations.

### Edge Cases

- Long comparison table content on narrow mobile screens (`375px`) MUST scroll horizontally inside its own `overflow-x-auto` wrapper without causing page-level horizontal overflow.
- Heading hierarchy MUST remain strictly sequential (`h1` -> `h2` -> `h3`) with no skipped heading levels and no uppercase eyebrow `<p>` labels above `<h2>`.
- Content MUST remain natural, human-readable Brazilian Portuguese with zero keyword stuffing.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Every `ServiceItem` in `src/data/services.ts` MUST include structured `detailedChecklist`, `comparison`, `idealProfiles`, and expanded `faqs` (`>= 7` for `limpeza-pos-obra`, `>= 5` for the other 4 services).
- **FR-002**: Every service page metadata (`seo.title`, `seo.description`) and `h1` MUST preserve the official city name `"São José do Rio Preto"` while also naturally covering the high-volume local search form `"Rio Preto"`.
- **FR-003**: `src/lib/schema.ts` MUST export `buildServiceSchema(service: ServiceItem)` generating valid `https://schema.org` `@type: "Service"` JSON-LD linked to `#organization` and covering both `"São José do Rio Preto"` and `"Rio Preto"`.
- **FR-004**: `src/app/servicos/[slug]/page.tsx` MUST render the new `ServiceChecklistSection` and `ServiceComparisonSection` RSC components and inject `buildServiceSchema(service)` alongside existing JSON-LD schemas.
- **FR-005**: All new components MUST be React Server Components (no `'use client'`), use `rem`/Tailwind utilities only (zero `px`), and pass WCAG 2.2 AA (`vitest-axe` + `@axe-core/playwright`).

### Key Entities

- **`ServiceChecklistGroup`**: `{ title: string; items: readonly string[] }`
- **`ServiceComparisonRow`**: `{ criterion: string; technical: string; common: string }`
- **`ServiceProfileItem`**: `{ title: string; description: string }`
- **`ServiceSchema`**: Schema.org `Service` JSON-LD object emitted per `/servicos/[slug]` route.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `/servicos/limpeza-pos-obra` contains both `"Rio Preto"` and `"São José do Rio Preto"` in `<title>`, `<meta name="description">`, `<h1>`, visible content, and JSON-LD, with 7+ high-intent FAQs and structured checklist + comparison table.
- **SC-002**: All 5 `/servicos/[slug]` routes emit 4 valid JSON-LD blocks (`HomeAndConstructionBusiness`, `Service`, `FAQPage`, `BreadcrumbList`).
- **SC-003**: `npm run lint`, `npm run type-check`, `npm run test:coverage` (`>= 90%` statements, branches, functions, lines), `npm run build`, and `npm run test:e2e` all pass with 0 errors and 0 WCAG violations.

## Assumptions

- URL slugs (`/servicos/limpeza-pos-obra`, etc.) remain stable to preserve already-indexed URLs, sitemap links, and internal references.
- Off-page ranking factors (Google Business Profile reviews, domain maturation, local backlinks) are operational actions outside the repository scope.
