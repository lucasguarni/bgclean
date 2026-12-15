---
description: "Task list for Feature 005 â€” Google Analytics 4 Integration"
---

# Tasks: IntegraÃ§Ã£o Google Analytics 4 (GA4)

- [X] T001 [P] [US1] [FE] Adicionar `analytics.gaMeasurementId` validado por regex em `src/config/site.ts`, `.env.example` e `README.md`
- [X] T002 [P] [US1] [US2] [US3] [FE] Implementar `src/lib/analytics.ts` com `trackPageView`, `trackQuoteSubmit` (`generate_lead`, zero PII) e `trackWhatsAppClick` (`whatsapp_click`)
- [X] T003 [P] [US1] [US3] [FE] Implementar `src/components/analytics/GoogleAnalytics.tsx` e `src/components/analytics/TrackedWhatsAppLink.tsx`
- [X] T004 [US1] [US2] [US3] [FE] Integrar `GoogleAnalytics` em `src/app/layout.tsx`, `trackQuoteSubmit` em `src/components/sections/QuoteFormSection.tsx` e `TrackedWhatsAppLink` nos CTAs de WhatsApp (`StickyHeader`, `HeroSection`, `FloatingWhatsApp`, `Footer`, `QuoteFormSection`, `servicos/[slug]/page.tsx`, `atendimento/[cidade]/page.tsx`)
- [X] T005 [QA] Escrever testes unitÃ¡rios/componentes em `tests/unit/analytics.test.ts` e `tests/components/ui-and-sections.test.tsx` e validar todos os quality gates (`lint`, `type-check`, `test:coverage >= 90%`, `build`, `test:e2e`)
