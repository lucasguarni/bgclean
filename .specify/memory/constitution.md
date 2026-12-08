<!--
Sync Impact Report:
- Version change: 1.0.0 → 2.0.0 (Amended: 2026-12-08)
- List of modified/added principles:
  - Principle I: Specification-Driven Development (SDD First) — Mandated strict adherence to `grill-me`, GitHub Spec-Kit skills, template-resolution scripts (`.specify/scripts/`), official templates, and the complete artifact set (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/`, `tasks.md`, `checklists/requirements.md`).
  - Principle II: React & Next.js Server-Side Architecture — Expanded with explicit SOLID principles, strict server/client boundaries, Next.js navigation primitives, and RSC + SSG/ISR defaults.
  - Principle III: Type Safety and Maintainability — Added strict TypeScript rules prohibiting `any`, unsound `as`, `!`, and `@ts-ignore`, requiring Zod-derived types (`z.infer`).
  - Principle IV: Canonical Domain, SEO Local (DDD 17) & GEO/LLMs Integrity — Formalized `./docs/` as the canonical source of truth for the 5 services, 7 DDD 17 cities, silo architecture without keyword cannibalization, JSON-LD (`HomeAndConstructionBusiness`, `FAQPage`, `BreadcrumbList`), `robots.txt` for AI crawlers, `sitemap.xml`, and `/llms.txt`.
  - Principle V: Design System (Stitch) & UX/CRO Consistency — Formalized Stitch project `projects/8308930148891573321` tokens, 4 UI states (Loading, Error, Empty, Success), centralized `src/config/site.ts`, and dynamic WhatsApp CRO.
  - Principle VI: Accessibility (WCAG 2.2 Level AA Minimum) — Added comprehensive WCAG 2.2 AA mandates (semantic HTML5, keyboard operability, focus management, form ARIA wiring, 4.5:1/3:1 contrast, 24x24px targets, `aria-live`, axe-core + manual audit).
  - Principle VII: Testing and Quality Gates (>= 90% Coverage) — Mandated TDD, zero-error ESLint (`npm run lint`), Vitest >= 90% coverage (`npm run test:coverage`), and Playwright E2E (`npm run test:e2e`).
  - Principle VIII: Security and Privacy — Added server-side Zod validation, no secrets in `NEXT_PUBLIC_*`, LGPD compliance, and resilient non-leaking webhook handling.
  - Principle IX: Performance and Reliability — Enforced Core Web Vitals (`LCP <= 2.5s`, `INP <= 200ms`, `CLS = 0`), `next/image` `.webp`/`.avif`, `next/font/google` `display: swap`, and minimal client JS.
  - Principle X: Documentation and Traceability — Enforced spec-to-code synchronization and ADR governance.
  - Principle XI: Human Approval and Git Safety (Non-Negotiable) — Prohibited autonomous git mutations (`commit`, `push`, `rebase`, `amend`) without explicit human authorization and Conventional Commits.
- Modified sections:
  - Technology Stack and Architecture Constraints, Development Workflow and Quality Gates (7 phases + Definition of Done checklist), and Governance (Amendment Policy + Runtime Guidance References in `.agents/rules/`).
- Version history:
  - 2.0.0 (2026-12-08): Major governance upgrade adopting full 11-principle SDD, SOLID, WCAG 2.2 AA, >= 90% test coverage, Playwright E2E, Git safety, and `.agents/rules/` specialists tailored to BGClean SEO/GEO.
  - 1.0.0 (2026-12-08): Initial ratified BGClean constitution.
- Removed sections: None
- Follow-up TODOs: Ensure `specs/001-seo-geo-site/` contains full artifact set (`research.md`, `quickstart.md`, `contracts/`, `checklists/requirements.md`).
-->

# BGClean Constitution

## Core Principles

### Principle I: Specification-Driven Development (SDD First)
All non-trivial features, architectural refactorings, and user-facing behavioral changes MUST adhere to the GitHub Spec-Kit Specification-Driven Development lifecycle. The pre-specification clarification gate (`grill-me`) is MANDATORY; no feature specification, architectural plan, or implementation code MAY be drafted before requirements, edge cases, and integration points are systematically clarified and confirmed.

Every feature specification MUST be authored strictly through the installed GitHub Spec-Kit skills (`speckit-specify`, `speckit-clarify`, `speckit-plan`, `speckit-tasks`, `speckit-checklist`, `speckit-analyze`, `speckit-implement`) and their helper scripts under `.specify/scripts/` (e.g., `resolve-template.ps1`, `create-new-feature.ps1`, `setup-plan.ps1`, `setup-tasks.ps1`, `check-prerequisites.ps1`). Authoring ad-hoc, summarized, or manually improvised specs outside the official templates in `.specify/templates/` (`spec-template.md`, `plan-template.md`, `tasks-template.md`, `checklist-template.md`) is STRICTLY PROHIBITED.

Every feature directory `specs/<###-feature-name>/` MUST contain the complete Spec-Kit artifact set with all mandatory template sections preserved:
- `spec.md` (User Scenarios & Testing with `Why this priority`, `Independent Test`, `Acceptance Scenarios`, `Edge Cases`, `Functional Requirements`, `Key Entities`, `Success Criteria` / `Measurable Outcomes`, and `Assumptions`)
- `plan.md` (`Summary`, `Technical Context`, `Constitution Check`, `Project Structure`, and `Complexity Tracking`)
- `research.md` (Phase 0 research decisions, SEO/GEO & Stitch trade-offs)
- `data-model.md` (Phase 1 domain DTOs, schemas, and state transitions)
- `quickstart.md` (Phase 1 developer & verification quickstart)
- `contracts/` (Phase 1 canonical contracts for Server Actions, JSON-LD schemas, and SEO/GEO endpoints synchronized with `./docs/`)
- `tasks.md` (Phase-ordered, story-grouped `[ID] [P?] [Story]` tasks with dependencies, parallel opportunities, and MVP strategy)
- `checklists/requirements.md` (Requirements and quality verification checklist following `checklist-template.md`)

Plans (`plan.md`) and tasks (`tasks.md`) MUST be strictly traceable to approved specification requirements. Implementation MUST NOT begin while material requirements, domain/SEO contracts, or mandatory Spec-Kit artifacts remain missing or ambiguous.

*Rationale*: Pre-implementation clarification and strict GitHub Spec-Kit template discipline prevent costly rework, eliminate ad-hoc documentation drift, and ensure reproducible, auditable engineering across all deliverables.

### Principle II: React and Next.js Server-Side Architecture
Applications MUST follow Next.js App Router architectural conventions (`src/app/` directory, nested layouts, loading states, error boundaries, Metadata Routes, Route Handlers, and Server Actions). React Server Components (RSC) combined with SSG/ISR (`generateStaticParams`) MUST be the default architectural paradigm for all public pages, data loading, and static SEO/GEO content so crawlers always receive complete server-rendered HTML. Client Components (`'use client'`) MUST ONLY be introduced when client-side interactivity, browser APIs, event listeners, or client-only hooks are strictly required (e.g., mobile navigation drawer, Before/After slider, interactive FAQ state keeping text in SSR DOM, phone mask, quote form submission).

Server and client boundaries MUST be minimal, clear, and explicit. Only serializable data MUST pass across boundaries. Server-only modules, webhook URLs, secrets, and credentials MUST NEVER be imported into or leaked into client bundles.

Component and module architecture MUST strictly adhere to SOLID principles:
- **Single Responsibility Principle (SRP)**: Segregate layouts, UI components, sections, SEO/JSON-LD builders, WhatsApp helpers, data catalogs, Server Actions, and Zod schemas into focused, cohesive units.
- **Open/Closed Principle (OCP)**: Favor component composition (`children`, compound components) over complex nested conditional branches.
- **Liskov Substitution Principle (LSP)**: Ensure substituted components or services preserve expected interfaces and runtime contracts.
- **Interface Segregation Principle (ISP)**: Keep component props and hook interfaces small, cohesive, and decoupled.
- **Dependency Inversion Principle (DIP)**: Decouple domain logic and UI from concrete external infrastructure (e.g., webhook HTTP delivery).

Navigation MUST use Next.js primitives (`Link`, `useRouter`, `usePathname`, `useSearchParams`). Semantic `<a>` links MUST be used for navigation; `<button>` elements MUST be used for actions. React Rules of Hooks MUST be observed unconditionally. State MUST be minimal and un-duplicated; derived values MUST be calculated during rendering rather than synchronized via `useEffect`. Premature memoization (`useMemo`, `useCallback`, `React.memo`) MUST NOT be introduced without verified performance bottlenecks.

*Rationale*: A disciplined React Server Component + SSG/ISR model with strict SOLID adherence guarantees maximum crawlability for SEO/GEO, high runtime performance, and maintainable client/server boundaries.

### Principle III: Type Safety and Maintainability
TypeScript strict mode MUST be maintained and enforced across all project files. The use of `any` is STRICTLY PROHIBITED in production code. Untrusted or dynamic values MUST be typed as `unknown` and narrowed through explicit type guards or runtime Zod schema validation.

Unsound type assertions (`as TargetType`), non-null assertions (`!`), and broad compiler suppressions (`@ts-ignore`) are PROHIBITED. The directive `@ts-expect-error` is permitted only for documented, unavoidable third-party typing anomalies accompanied by an explanatory comment.

Domain types, DTOs, and form interfaces MUST be derived from canonical data contracts and Zod validation schemas (e.g., `z.infer<typeof schema>`) to guarantee single-source typing. Code MUST prioritize readability and maintainability over clever abstractions. Reusable abstractions MUST only be created when duplication and domain responsibility are clearly established.

*Rationale*: Compile-time type safety eliminates runtime exceptions, accelerates refactoring confidence, and guarantees interface contracts across the application.

### Principle IV: Canonical Domain, SEO Local (DDD 17) & GEO/LLMs Integrity
The repository directory `./docs/` is the canonical, authoritative source of truth for all business domain rules, regional coverage, design guidelines, SEO Local architecture, GEO/LLM optimization, and `/llms.txt` specification:
- `docs/regras_globais_do_projeto_e_contexto.md`
- `docs/design_system_e_estrutura_de_layout.md`
- `docs/diretrizes_de_seo_local_e_geo_llms.md`
- `docs/especifica_o_do_arquivo_llms_txt.md`

All routes and content MUST strictly preserve the non-cannibalizing silo architecture for **São José do Rio Preto - SP (DDD 17)**:
- `/` — Anchor city Home (São José do Rio Preto - SP) + overview of all 5 core services.
- `/servicos/[slug]` — 5 dedicated service silos (`higienizacao-de-estofados`, `recuperacao-de-marmore`, `limpeza-pos-obra`, `limpeza-box-banheiro`, `limpeza-tapetes-cortinas`).
- `/atendimento/[cidade]` — 7 dedicated local city silos (`sao-jose-do-rio-preto`, `bady-bassitt`, `mirassol`, `cedral`, `catanduva`, `votuporanga`, `olimpia`) with unique regionalized copy and local social proof (Damha, Quinta do Golfe, Georgina Business Park, Redentora, Vila Imperial).

Every public page MUST enforce:
- Unique `metadata` (`title`, `description`, `alternates.canonical`, OpenGraph) and strictly ONE `<h1>` per page.
- Explicit GEO entity clarity (`Empresa -> Serviço -> Técnica -> Localização`) in the opening paragraphs.
- Direct FAQ answers (40 to 60 words, answering in the first sentence without commercial fluff) synchronized 1:1 with `FAQPage` JSON-LD.
- Server-rendered `application/ld+json` containing `@type: "HomeAndConstructionBusiness"` (`areaServed` with all 7 cities, `hasOfferCatalog` with all 5 services), `@type: "FAQPage"`, and `@type: "BreadcrumbList"` on all subpages.
- Automatic `/sitemap.xml` (`1.0` Home, `0.9` services, `0.8` cities), `/robots.txt` explicitly allowing `*`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, and `Google-Extended`, and `/llms.txt` synchronized with `src/config/site.ts`, `src/data/services.ts`, and `src/data/cities.ts`.
- Descriptive SEO `.webp` filenames (service + city in kebab-case) and technical + localized `alt` text on every image.

Inventing unverified claims, generic superlatives ("o melhor", "incrível"), or diverging from the canonical service/city catalog is STRICTLY PROHIBITED.

*Rationale*: Strict adherence to canonical SEO Local and GEO rules ensures high organic visibility in Google Search and accurate citation by generative engines (ChatGPT, Perplexity, Google Gemini, AI Overviews).

### Principle V: Design System (Stitch) and UX/CRO Consistency
UI implementation MUST follow the canonical Design System and 6 reference screens from Stitch project `projects/8308930148891573321` (`CleanPro Especializada - Design System`) reconciled with `docs/design_system_e_estrutura_de_layout.md`, using the brand identity centralized in `src/config/site.ts` (default placeholder `"BGClean"`, overridable via `.env`). Introducing competing UI component libraries, alternate CSS frameworks, or unapproved visual tokens is PROHIBITED.

Brand color tokens MUST be respected strictly:
- Surfaces: `#FFFFFF` (`surface`), `#F8FAFC` (`surface-subtle`), `#F1F5F9` (`surface-container`).
- Authority: `#0F172A` (`navy-authority`), `#475569` (`on-surface-muted`).
- Hygiene & Freshness: `#0284C7` (`hygiene-cyan`), `#006398` (`hygiene-cyan-text` accessible on light surfaces), `#E7F2FF` (`hygiene-cyan-container`).
- Conversion (WhatsApp CTA ONLY): `#10B981` (`whatsapp-emerald`) with `#002113` (`on-whatsapp-emerald`) and `#00A572` hover.

Every interactive UI feature (such as the Quick Quote Form and Before/After Showcase) MUST explicitly handle core states:
1. **Loading / Pending State**: Accessible loading indicator and disabled submit button to prevent duplicate submissions.
2. **Error State**: Informative pt-BR validation or fallback feedback preserving user input.
3. **Empty / Default State**: Clear initial guidance and contextual pre-selection (service/city).
4. **Success State**: Immediate confirmation and automatic formatted WhatsApp handoff.

Every primary WhatsApp CTA MUST dynamically inject the current page's service and/or city via a centralized helper (`buildWhatsAppUrl`). Responsive layout standards MUST be enforced across mobile, tablet, and desktop (`max-w-[1280px]`) without horizontal overflow.

*Rationale*: Faithful design system execution, centralized brand configuration, and disciplined CRO states maximize lead conversion while maintaining visual consistency.

### Principle VI: Accessibility (WCAG 2.2 Level AA Minimum)
Applications MUST achieve and maintain compliance with **WCAG 2.2 Level AA** as a non-negotiable baseline across all views and interactive user journeys.

Native semantic HTML5 elements (`<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`, `<article>`, `<aside>`, `<button>`, `<a>`, `<fieldset>`, `<details>`, `<summary>`) MUST be used according to their designed semantics. ARIA attributes MUST ONLY be used when native HTML cannot convey the required accessibility semantics.

Full keyboard operability MUST be guaranteed: all interactive elements (menu drawer, Before/After slider, FAQ accordion, quote form, links) must be accessible via Tab/Shift+Tab, operable via Enter/Space/Escape/Arrows, have prominent focus indicators (`:focus-visible`), and never cause keyboard traps (WCAG 2.1.1, 2.1.2, 2.4.7). Dynamic interactive overlays (mobile menu drawer) MUST manage focus properly and return focus to the trigger upon dismissal (WCAG 2.4.3).

Forms MUST explicitly associate labels with inputs using matching `id`/`htmlFor`, connect descriptive help and validation errors via `aria-describedby`, and signal invalid states via `aria-invalid="true"` (WCAG 3.3.1, 3.3.2). Contrast ratios MUST meet or exceed 4.5:1 for normal text and 3:1 for large text and essential UI components/states (WCAG 1.4.3, 1.4.11). Color MUST NEVER be used as the sole indicator of state or error (WCAG 1.4.1).

Touch and pointer targets MUST meet the minimum target size of 24x24 CSS pixels with adequate spacing (WCAG 2.5.8). Screen reader announcements for form status updates and errors MUST be conveyed through appropriate ARIA live regions (`aria-live="polite"` or `"assertive"`, WCAG 4.1.3). Motion MUST respect `prefers-reduced-motion`. Verification MUST combine automated scans (`axe-core`) with manual keyboard and screen reader auditing per `.agents/rules/02-accessibility.md`. Full WCAG compliance MUST NEVER be claimed based solely on automated scans.

*Rationale*: Digital accessibility is a legal, ethical, and SEO/quality imperative ensuring all users, regardless of ability or assistive technology, can navigate and request quotes effortlessly.

### Principle VII: Testing and Quality Gates (>= 90% Coverage)
A minimum code coverage threshold of **90% across statements, branches, functions, and lines** MUST be maintained for all production code (`src/lib/`, `src/actions/`, `src/components/`, `src/data/`, `src/config/`), where supported by configured testing tooling. Test-Driven Development (TDD) MUST be practiced: test specifications and test suites MUST be authored before implementation (Red-Green-Refactor cycle).

Static analysis and testing quality gates are MANDATORY before any delivery or commit authorization:
1. **Static Analysis & Linting**: ESLint (`npm run lint`) MUST execute and pass with zero errors, enforcing Next.js Core Web Vitals, React, and TypeScript rules.
2. **Type Checking**: TypeScript strict compilation (`npm run type-check`) MUST pass with zero errors.
3. **Unit & Component Testing**: Vitest test suites (`npm run test:coverage`) MUST pass with >= 90% coverage across statements, branches, functions, and lines.
4. **End-to-End Testing**: Playwright suites (`npm run test:e2e`) MUST pass for all critical user journeys (Home, service silos, city silos, Before/After slider, FAQ accordion, Quick Quote Form, and HTTP 200 verification of `/robots.txt`, `/sitemap.xml`, `/llms.txt`, JSON-LD).

Testing strategy MUST follow the Testing Pyramid:
- **Unit Tests**: WhatsApp URL builder, JSON-LD builders (`HomeAndConstructionBusiness`, `FAQPage`, `BreadcrumbList`), `/llms.txt` generator, Zod validators, phone mask, and SEO/route consistency.
- **Component Tests**: Observable user behavior, interactive states, keyboard navigation, and automated accessibility (`vitest-axe` / `axe-core`) via React Testing Library and `@testing-library/user-event`.
- **Integration Tests**: Server Action `submitQuoteAction` execution including optional `LEAD_WEBHOOK_URL` delivery and resilient timeout/error fallback.
- **End-to-End Tests**: Full SSR/SSG user journeys and SEO/GEO artifact verification via Playwright.

Bug fixes MUST include a regression test reproducing the defect prior to committing the fix. Lowering coverage thresholds, excluding production files without architectural sign-off, or introducing superficial tests to inflate metrics is STRICTLY PROHIBITED.

*Rationale*: Rigorous TDD, >= 90% coverage, ESLint, and Playwright E2E prevent regressions in SEO/GEO metadata, JSON-LD schemas, and lead conversion flows.

### Principle VIII: Security and Privacy
Security boundaries MUST be enforced on the server. Client-side input masks and form checks are UX affordances and MUST NEVER replace server-side validation. Secrets, private tokens, and internal webhook URLs (`LEAD_WEBHOOK_URL`) MUST NEVER be exposed via `NEXT_PUBLIC_*` environment variables or leaked into client bundles.

All user-supplied input (form fields, route params, query parameters) MUST be treated as untrusted and validated against strict Zod schemas on the server before processing. Outbound webhook calls MUST enforce strict timeouts (`<= 3000ms`), never block lead conversion, and sanitize error logs.

Error messages, server logs, and client bundles MUST NEVER expose stack traces, internal hostnames, or unnecessary PII (LGPD compliance). Defenses against XSS (including safe JSON-LD serialization escaping `<` as `\u003c`), open redirects (strict `https://wa.me/` host enforcement), and clickjacking (`X-Frame-Options` / CSP headers) MUST be maintained.

*Rationale*: Strict security and LGPD practices protect customer contact data and maintain operational reliability without degrading conversion.

### Principle IX: Performance and Reliability
Applications MUST minimize client-side JavaScript execution by leveraging React Server Components, static generation (`generateStaticParams`), and minimal client islands. Media and assets MUST be optimized using Next.js native primitives (`next/image` with `.webp`/`.avif` and explicit dimensions, `next/font/google` with `Plus Jakarta Sans` + `Inter` and `display: "swap"`).

Below-the-fold interactive components MUST avoid blocking LCP hydration. Performance targets MUST comply with Core Web Vitals (**`LCP <= 2.5s`**, **`INP <= 200ms`**, **`CLS = 0`**). Performance optimizations MUST be validated empirically on production builds (`npm run build && npm run start`).

*Rationale*: Core Web Vitals directly influence Google local search rankings, bounce rates on mobile networks, and overall conversion rate.

### Principle X: Documentation and Traceability
Feature specifications (`specs/<feature-name>/spec.md`), implementation plans (`plan.md`), research (`research.md`), data models (`data-model.md`), contracts (`contracts/`), checklists (`checklists/requirements.md`), and task breakdowns (`tasks.md`) MUST be kept strictly synchronized with the codebase.

Traceability MUST be maintained across the entire SDD lifecycle: every acceptance criterion must trace to canonical directives in `./docs/`, Stitch design screens, and corresponding automated test suites. Creating duplicate or conflicting documentation outside `./docs/` and `specs/` is PROHIBITED.

*Rationale*: Comprehensive traceability ensures long-term maintainability and auditable compliance with SEO, GEO, and engineering standards.

### Principle XI: Human Approval and Git Safety (Non-Negotiable)
Autonomous execution of `git commit`, `git push`, `git rebase`, or `git commit --amend` by AI assistants, tools, or automated scripts is STRICTLY PROHIBITED. Every git commit operation REQUIRES explicit, documented human authorization for that specific action.

Prior to requesting commit authorization, the implementer or agent MUST present a comprehensive summary including:
1. Modified, created, or deleted files.
2. Test execution outputs and coverage percentages (verifying statement, branch, function, line >= 90%).
3. Type-check (`npm run type-check`), linting (`npm run lint`), and production build (`npm run build`) verification results.
4. SEO/GEO (`robots.txt`, `sitemap.xml`, `llms.txt`, JSON-LD) and WCAG 2.2 AA accessibility audit results.
5. Disclosed limitations, skipped checks, or remaining external dependencies.

Authorization to plan, specify, or implement a feature DOES NOT imply authorization to commit or push code. Commit messages MUST adhere strictly to the Conventional Commits specification (`feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:`, `perf:`).

*Rationale*: The human-in-the-loop gate ensures ultimate accountability, prevents unauthorized repository mutations, and guarantees quality gates are verified before persistence.

## Technology Stack and Architecture Constraints

The project technology stack is governed by the following constraints:
- **Framework & Core Runtime**: Next.js App Router (`src/app/`), React 19, TypeScript in strict mode, Node.js 22+.
- **Styling & Design System**: Tailwind CSS configured with the exact design tokens from Stitch project `projects/8308930148891573321`, following `.agents/rules/01-frontend-nextjs.md` and `.agents/rules/02-accessibility.md`.
- **State Management & Forms**: Minimal local React state, Next.js Server Actions (`src/actions/`), Zod for schema validation and type inference.
- **Data & Configuration**: Static typed catalogs (`src/config/site.ts`, `src/data/*.ts`), optional server-side webhook (`LEAD_WEBHOOK_URL`); zero database dependency in MVP (YAGNI).
- **SEO & GEO Tooling**: Next.js Metadata API (`generateMetadata`), Metadata Routes (`robots.ts`, `sitemap.ts`), static Route Handler (`src/app/llms.txt/route.ts`), typed JSON-LD builders (`src/lib/schema.ts`), `sharp` for `.webp` optimization.
- **Testing Tooling**: Vitest + `@vitest/coverage-v8`, React Testing Library, `@testing-library/user-event`, `vitest-axe` / `@axe-core/playwright` for accessibility scanning, Playwright for E2E user journeys.

## Development Workflow and Quality Gates

All development within this repository MUST advance through the mandatory GitHub Spec-Kit SDD phases using the official skills and `.specify/scripts/` template resolvers:
1. *Phase 1 — Clarification Gate (`grill-me`)*: Mandatory discovery interview resolving requirements, domain rules, SEO/GEO strategy, Stitch alignment, and edge cases before specification.
2. *Phase 2 — Specification (`speckit-specify`)*: Resolving `spec-template.md` and authoring `specs/<###-feature-name>/spec.md` with prioritized user stories (`Why this priority`, `Independent Test`, `Acceptance Scenarios`), edge cases, functional requirements, key entities, measurable outcomes, assumptions, and `checklists/requirements.md`.
3. *Phase 3 — Clarification Audit (`speckit-clarify`)*: Auditing and refining spec ambiguities before planning.
4. *Phase 4 — Architectural Planning (`speckit-plan`)*: Resolving `plan-template.md` and generating `specs/<###-feature-name>/plan.md` (including `Constitution Check`), `research.md`, `data-model.md`, `quickstart.md`, and `contracts/`.
5. *Phase 5 — Task Breakdown (`speckit-tasks`)*: Resolving `tasks-template.md` and generating story-grouped, dependency-ordered `specs/<###-feature-name>/tasks.md` with `[ID] [P?] [Story]` format, phase checkpoints, and `[FE]`, `[SEO/GEO]`, `[A11Y]`, `[QA]` tags.
6. *Phase 6 — Cross-Artifact Analysis (`speckit-analyze`)*: Automated consistency analysis across `spec.md`, `plan.md`, `tasks.md`, `research.md`, `data-model.md`, `contracts/`, `checklists/requirements.md`, and code. Gate approval required before implementation.
7. *Phase 7 — Test-First Implementation (`speckit-implement`)*: TDD execution, component authoring, and verification.

### Definition of Done Quality Checklist
- [ ] Requirements clarified via `grill-me` and formal specification approved.
- [ ] Complete GitHub Spec-Kit artifact set generated via official templates (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/`, `tasks.md`, `checklists/requirements.md`).
- [ ] All observable acceptance criteria satisfied.
- [ ] ESLint static analysis clean with zero errors (`npm run lint`).
- [ ] TypeScript strict compilation clean with zero errors (`npm run type-check`).
- [ ] Unit & Component tests passing with minimum 90% coverage on statements, branches, functions, and lines (`npm run test:coverage`).
- [ ] End-to-End user journeys passing via Playwright (`npm run test:e2e`).
- [ ] Production build succeeds cleanly (`npm run build`) with all 13 public routes + `/robots.txt`, `/sitemap.xml`, `/llms.txt` generated.
- [ ] SEO Local (DDD 17) & GEO/LLMs gates verified (1 `<h1>`/page, unique metadata & canonical, valid JSON-LD synced with DOM, AI crawlers allowed, `.webp` SEO filenames & `alt`).
- [ ] WCAG 2.2 AA accessibility requirements audited and verified (axe-core + manual keyboard check).
- [ ] Loading, Error, Empty, and Success states verified on interactive components.
- [ ] Responsive behavior verified across mobile, tablet, and desktop without horizontal overflow.
- [ ] Canonical directives in `./docs/` and Stitch Design System fidelity verified.
- [ ] Human authorization explicitly granted before executing `git commit`.

## Governance

This constitution is the supreme architectural document governing this project. In any conflict between informal conventions, individual pull requests, and this constitution, the constitution PREVAILS.

### Amendment Policy
1. Any proposed amendment MUST be documented in writing with a clear rationale, identifying affected principles and rules.
2. Compatibility analysis with existing feature specifications and codebase MUST be conducted.
3. Formal human review and explicit approval is MANDATORY.
4. The version MUST be updated following Semantic Versioning (SemVer 2.0.0):
   - **MAJOR**: Incompatible governance updates, principle removals, or fundamental policy shifts.
   - **MINOR**: Addition of new principles, sections, or materially expanded mandates.
   - **PATCH**: Non-semantic clarifications, typo corrections, and formatting adjustments.
5. The Sync Impact Report at the top of this document MUST be updated with the version diff and modification summary.

### Compliance Review
Every pull request, feature specification, and architectural review MUST explicitly verify compliance with this constitution. Complexity additions and deviations MUST be justified.

### Runtime Guidance References
- Spec Orchestrator Lead: `.agents/rules/00-spec-orchestrator.md`
- Frontend React / Next.js Guidelines: `.agents/rules/01-frontend-nextjs.md`
- Accessibility Guidelines: `.agents/rules/02-accessibility.md`
- SEO Local & GEO (LLMs) Specialist: `.agents/rules/03-seo-geo-llms.md`
- Canonical Project Directives: `./docs/`

**Version**: 2.0.0 | **Ratified**: 2026-12-08 | **Last Amended**: 2026-12-08
