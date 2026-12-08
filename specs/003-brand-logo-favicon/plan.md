# Implementation Plan: Identidade Visual Oficial (Logo, Favicon & Schema.org)

**Branch**: `003-brand-logo-favicon` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

## Summary
Isolar a logo oficial da BG Clean e o símbolo do favicon diretamente do cartão de visitas enviado usando `sharp` (com remoção limpa do fundo claro e geração da variante clara para o Footer `#0F172A`), gerar `favicon.ico`, `icon.png` e `apple-icon.png` via convenções nativas do Next.js App Router, atualizar `StickyHeader`, `Footer`, `site.ts` e JSON-LD (`HomeAndConstructionBusiness.logo` e `Brand.logo`).

## Technical Context
- **Image Processing**: `sharp` (já instalado) + script scratch de recorte, remoção de fundo com anti-aliasing suave, versão clara (navy -> white) e empacotamento ICO multi-resolução (16x16, 32x32, 48x48).
- **Next.js App Router Conventions**: `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`.
- **Testing**: Vitest (`>= 90%` coverage), `vitest-axe`, Playwright E2E + `@axe-core/playwright`.

## Constitution Check
- **Principle I–XI**: ✅ PASS — Spec-Kit completo (`003-brand-logo-favicon`), `.webp` com nomes SEO, `rem` only, WCAG 2.2 AA, `CLS = 0`, >= 90% coverage, zero commit autônomo.

## Project Structure
- `public/images/logo-bgclean-limpeza-especializada-sao-jose-do-rio-preto.webp`
- `public/images/logo-bgclean-limpeza-especializada-clara-sao-jose-do-rio-preto.webp`
- `src/app/favicon.ico`, `src/app/icon.png`, `src/app/apple-icon.png`
- `src/config/site.ts`, `src/lib/schema.ts`, `src/components/layout/StickyHeader.tsx`, `src/components/layout/Footer.tsx`
- `tests/unit/schema.test.ts`, `tests/components/ui-and-sections.test.tsx`, `tests/e2e/seo-geo-conversion.spec.ts`

## Complexity Tracking
Nenhuma violação à Constitution.
