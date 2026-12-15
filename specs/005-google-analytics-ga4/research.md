# Phase 0 Research: GA4 no Next.js App Router sem Perda de Performance

**Feature**: `005-google-analytics-ga4` | **Date**: 2026-12-15

1. **`send_page_view: false` + `usePathname()`**: Configurar `gtag('config', id, { send_page_view: false })` e emitir `page_view` exclusivamente via `useEffect([pathname])` elimina duplicidade de pageview no carregamento inicial e garante rastreamento preciso em navegações SPA client-side.
2. **Nomenclatura Recomendada pelo GA4 (`generate_lead`)**: Usar o evento recomendado `generate_lead` para envios do formulário habilita relatórios nativos de conversão/Key Events no GA4 sem configuração extra.
3. **LGPD & Segurança**: Validar `NEXT_PUBLIC_GA_MEASUREMENT_ID` com `/^G-[A-Z0-9]+$/i` e nunca incluir `name`, `whatsapp` ou `location` livre do usuário nos parâmetros do evento.
