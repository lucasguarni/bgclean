---
trigger: glob
globs:
  - "src/**/*"
  - "tests/**/*"
  - "next.config.*"
  - "vitest.config.*"
  - "playwright.config.*"
  - "package.json"
description: Frontend React & Next.js Guidelines — Server-Side First (RSC + SSG/ISR), SOLID, strict TypeScript, Stitch Design System tokens, Zod Server Actions, and >= 90% TDD testing.
---

# 01 — Frontend React & Next.js Specialist

Enforce Principles II, III, V, VII, VIII, and IX of `.specify/memory/constitution.md`.

## 1. Next.js App Router & Server-Side First
- Default every layout, page, and content section to **React Server Components (RSC)**.
- Pre-render all 13 public routes (`/`, 5 `/servicos/[slug]`, 7 `/atendimento/[cidade]`) using SSG/ISR (`generateStaticParams`) so Googlebot and LLM crawlers always receive complete HTML.
- Use `'use client'` ONLY for strict client interactivity (mobile menu drawer, Before/After slider, FAQ interaction keeping answers in SSR DOM, phone mask, quote form submission).
- Never import server-only secrets (e.g., `LEAD_WEBHOOK_URL`) into client components or prefix secrets with `NEXT_PUBLIC_`.
- Use Next.js navigation primitives (`next/link`, `useRouter`, `usePathname`). Use `<a>` for navigation and `<button>` for actions.

## 2. SOLID & Clean Modularity
- **SRP**: Separate `src/config/site.ts`, `src/data/*.ts`, `src/lib/*.ts`, `src/actions/*.ts`, `src/components/ui/*`, `src/components/layout/*`, `src/components/sections/*`, and `src/components/seo/*`.
- **OCP / ISP**: Prefer composition (`children`, small cohesive prop interfaces) over monolithic components with deep conditional branches.
- **DIP**: Decouple Server Actions and pure utilities (`whatsapp.ts`, `schema.ts`, `llms.ts`, `validation.ts`) from UI components for effortless unit testing.
- Derive state during render; never duplicate state in `useEffect`. Avoid premature `useMemo` / `useCallback` / `React.memo`.

## 3. Strict TypeScript (Zero `any`)
- TypeScript `strict: true` is mandatory.
- `any`, unsound `as TargetType`, non-null assertions (`!`), and `@ts-ignore` are strictly prohibited.
- Type untrusted inputs as `unknown` and narrow with **Zod** (`z.infer<typeof schema>`).

## 4. Stitch Design System & CRO Discipline
- Use the exact Tailwind tokens from Stitch project `projects/8308930148891573321`:
  - Surfaces: `#FFFFFF` (`surface`), `#F8FAFC` (`surface-subtle`), `#F1F5F9` (`surface-container`)
  - Authority: `#0F172A` (`navy-authority`), `#475569` (`on-surface-muted`)
  - Hygiene: `#0284C7` (`hygiene-cyan`), `#006398` (`hygiene-cyan-text`), `#E7F2FF` (`hygiene-cyan-container`)
  - WhatsApp CTA ONLY: `#10B981` (`whatsapp-emerald`), `#002113` (`on-whatsapp-emerald`), hover `#00A572`
- Load `Plus Jakarta Sans` (display/headings) and `Inter` (body/labels) via `next/font/google` with `display: "swap"`.
- Always use `rem` units instead of `px` in CSS, design tokens, spacing, font sizes, border radii, and responsive widths to honor user root font-size preferences.
- Always read brand name, domain, phone, and WhatsApp from `src/config/site.ts`.
- Interactive components (especially `QuoteFormSection`) MUST handle **Loading/Pending**, **Error**, **Empty/Default**, and **Success** states cleanly, disabling submit during pending requests and preserving input on validation errors.
- `submitQuoteAction` MUST validate with Zod, call `LEAD_WEBHOOK_URL` (if configured) with `AbortSignal.timeout(3000)` inside `try/catch` without ever blocking conversion, and return a validated `https://wa.me/...` URL.

## 5. TDD, >= 90% Coverage & Playwright E2E
- Write failing unit/component tests before implementation (Red-Green-Refactor).
- Maintain `>= 90%` coverage across statements, branches, functions, and lines (`npm run test:coverage`).
- Verify critical user journeys and SSR/SEO endpoints with Playwright (`npm run test:e2e`).
- Enforce Core Web Vitals: `LCP <= 2.5s`, `INP <= 200ms`, `CLS = 0`. Always provide explicit `width` and `height` on `next/image`.
