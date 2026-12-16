# Research Decisions: Service Pages Local SEO & Topical Authority Depth

## 1. Competitor Analysis (`riopreto.alimpadora.com/limpeza-pos-obra-em-rio-preto/`)
- **Observation**: The #1 organic result for `"limpeza pós obra rio preto"` ranks due to exact-match `"Rio Preto"` signals in URL/title/H1, domain age, and sheer topical coverage, despite employing legacy keyword stuffing (~17.6k words, 676 mentions of `"rio preto"`).
- **Decision**: Do **not** replicate keyword stuffing (high penalty risk for new domains and poor conversion UX). Instead, adopt a **White-Hat Topical Authority** approach:
  1. Include both `"Rio Preto"` (high-volume colloquial query) and `"São José do Rio Preto"` (official canonical city entity) naturally in `<title>`, `<meta name="description">`, `<h1>`, section headings, FAQs, and `Service` JSON-LD.
  2. Add structured, genuinely useful decision-support content (~1,000–1,400 words total per service page) answering real buyer questions: room/surface checklist, technical vs. regular cleaning comparison, property types served in Rio Preto/DDD 17, and 5–7 high-intent FAQs (pricing basis, duration, surface protection, condominium attendance).
  3. Keep existing clean slugs (`/servicos/limpeza-pos-obra`) to avoid breaking already-indexed URLs or creating redirect chains.

## 2. Dedicated `Service` JSON-LD Schema
- **Decision**: Emit a dedicated `@type: "Service"` JSON-LD block on `/servicos/[slug]` pages via `buildServiceSchema(service)` linked to `provider: { "@id": "https://www.bgcleanriopreto.com.br/#organization" }`, with `areaServed` explicitly defining `City` `"São José do Rio Preto"` (`alternateName: "Rio Preto"`) plus DDD 17 regional coverage.
- **Rationale**: Reinforces the specific service entity on its own silo URL for Google rich understanding and AI/LLM retrieval (GEO), without duplicating the full 117-city array unnecessarily inside `Service`.

## 3. Accessible Comparison Table Design
- **Decision**: Render a native HTML `<table>` inside a `<div className="overflow-x-auto">` wrapper with `<caption className="sr-only">`, `<thead >` with `<th scope="col">`, and `<tbody>` with `<th scope="row">` for each comparison criterion.
- **Rationale**: Full WCAG 2.2 AA screen-reader navigability, zero mobile horizontal page overflow, and direct extractability by Google Featured Snippets and LLMs.
