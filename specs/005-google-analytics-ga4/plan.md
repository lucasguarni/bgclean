# Implementation Plan: Google Analytics 4 (Pageview, Formulário e WhatsApp CRO)

**Branch**: `005-google-analytics-ga4` | **Date**: 2026-12-15 | **Spec**: [spec.md](./spec.md)

## Summary
Adicionar rastreamento tipado de GA4 controlado por `NEXT_PUBLIC_GA_MEASUREMENT_ID` usando `next/script` (`afterInteractive`), sem dependências externas extras, com `page_view` SPA via `usePathname()`, evento padrão `generate_lead` (zero PII) no envio validado de `QuoteFormSection` e `whatsapp_click` via componente folha `TrackedWhatsAppLink` nos CTAs de WhatsApp.

## Technical Context
- **Runtime**: Next.js 15 App Router, React 19, TypeScript strict (zero `any`)
- **Script Loading**: `next/script` com `strategy="afterInteractive"` (zero bloqueio de LCP/CLS)
- **Testing**: Vitest (`>= 90%` coverage) + React Testing Library + Playwright E2E

## Constitution Check
- **Principle I–XI**: ✅ PASS — Spec-Kit completo (`005-google-analytics-ga4`), RSC preservado via folha cliente mínima, zero `any`, zero PII (LGPD), regex validation no Measurement ID, cobertura >= 90%, zero commit autônomo.

## Project Structure
- `src/config/site.ts`, `.env.example`, `README.md`
- `src/lib/analytics.ts`
- `src/components/analytics/GoogleAnalytics.tsx`
- `src/components/analytics/TrackedWhatsAppLink.tsx`
- `src/app/layout.tsx`, `src/components/sections/QuoteFormSection.tsx`, `src/components/layout/StickyHeader.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/FloatingWhatsApp.tsx`, `src/components/sections/HeroSection.tsx`, `src/app/servicos/[slug]/page.tsx`, `src/app/atendimento/[cidade]/page.tsx`
- `tests/unit/analytics.test.ts`, `tests/components/ui-and-sections.test.tsx`

## Complexity Tracking
Nenhuma violação à Constitution.
