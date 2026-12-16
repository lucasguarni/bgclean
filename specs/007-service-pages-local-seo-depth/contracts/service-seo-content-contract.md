# Contract: Service Page Local SEO & Content Structure

## Metadata & Heading Invariants
1. Every `/servicos/[slug]` route MUST include both `"São José do Rio Preto"` and `"Rio Preto"` across its `<title>`, `<meta name="description">`, and `<h1>`.
2. `/servicos/limpeza-pos-obra` MUST include both `"Rio Preto"` and `"São José do Rio Preto"` directly in `<title>` and `<h1>`.
3. Zero uppercase eyebrow `<p>` labels above `<h2>`.

## Structured Data Invariants
Every `/servicos/[slug]` route MUST emit 4 JSON-LD scripts:
1. `HomeAndConstructionBusiness` (`buildBusinessSchema`)
2. `Service` (`buildServiceSchema`)
3. `FAQPage` (`buildFaqSchema`)
4. `BreadcrumbList` (`buildBreadcrumbSchema`)

## Content Depth & Accessibility Invariants
1. `limpeza-pos-obra` MUST have `>= 7` FAQs; the other 4 services MUST have `>= 5` FAQs.
2. Every service MUST provide `>= 3` checklist groups, `>= 4` comparison rows, and `>= 3` ideal property/client profiles.
3. The comparison table MUST use semantic `<table>`, `<caption>`, `<th scope="col">`, `<th scope="row">`, and `overflow-x-auto` wrapper with zero `px` units in `src/`.
