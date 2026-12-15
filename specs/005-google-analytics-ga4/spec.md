# Feature Specification: Integração Google Analytics 4 (Pageview, Formulários e WhatsApp CRO)

**Feature Branch**: `005-google-analytics-ga4`

**Created**: 2026-12-15

**Status**: Approved (Ready for Implementation)

**Input**: Integrar Google Analytics 4 (GA4) controlado pela variável de ambiente `NEXT_PUBLIC_GA_MEASUREMENT_ID`, contabilizando `page_view` (incluindo navegação SPA entre rotas do Next.js App Router), `generate_lead` no envio validado do formulário de orçamento e `whatsapp_click` nos CTAs diretos de WhatsApp — sem envio de PII (LGPD) e sem impacto em LCP/CLS.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Rastreamento de `page_view` Inicial e Navegação SPA (Priority: P1) 🎯 MVP

Como gestor de marketing/SEO da BGClean, quero que cada visita inicial e cada transição SPA entre Home, páginas de serviços (`/servicos/[slug]`) e páginas de cidades (`/atendimento/[cidade]`) registre exatamente um evento `page_view` no GA4 sem contagem duplicada.

**Why this priority**: Permite medir tráfego orgânico por serviço e por cidade do DDD 17.

**Independent Test**: Renderizar `GoogleAnalytics` com `measurementId="G-TEST123456"` e validar disparo único de `page_view` ao montar e a cada alteração de `pathname`, bem como inatividade total quando `measurementId` não está configurado.

**Acceptance Scenarios**:

1. **Given** `NEXT_PUBLIC_GA_MEASUREMENT_ID` está configurado com formato válido `G-XXXXXXXXXX`, **When** o visitante carrega a página e navega entre rotas, **Then** o GA4 é carregado com `strategy="afterInteractive"` (`send_page_view: false` no config) e dispara `page_view` com `page_path` atualizado a cada rota.
2. **Given** `NEXT_PUBLIC_GA_MEASUREMENT_ID` está vazio ou inválido, **When** a aplicação renderiza, **Then** nenhum script de terceiros do Google Analytics é injetado e as funções de tracking operam em no-op seguro.

---

### User Story 2 - Evento `generate_lead` no Envio Validado do Formulário (Priority: P1)

Como gestor de conversão (CRO), quero contabilizar um evento `generate_lead` no GA4 toda vez que o formulário de orçamento rápido for validado e enviado com sucesso, informando serviço e rota de origem — sem jamais enviar dados pessoais (nome, telefone ou bairro).

**Why this priority**: Mede a taxa de conversão real do formulário em cada LP (Home, serviços e cidades) respeitando a LGPD.

**Independent Test**: Submeter `QuoteFormSection` com dados inválidos (verificando que `generate_lead` NÃO dispara) e com dados válidos (verificando que `generate_lead` dispara com `service_slug`, `service_name` e `source_path`, sem `name` ou `whatsapp`).

**Acceptance Scenarios**:

1. **Given** o visitante envia o formulário com dados válidos, **When** `submitQuoteAction` retorna `success: true`, **Then** `trackQuoteSubmit` dispara `gtag('event', 'generate_lead', { service_slug, service_name, source_path, lead_source: 'quote_form' })` antes/junto à abertura do WhatsApp.
2. **Given** o visitante tenta enviar com campos inválidos, **When** a validação Zod falha, **Then** nenhum evento `generate_lead` é enviado.

---

### User Story 3 - Evento `whatsapp_click` nos CTAs Diretos de WhatsApp (Priority: P2)

Como gestor de conversão (CRO), quero contabilizar cliques nos botões diretos de WhatsApp (Header, Hero, Botão Flutuante Mobile, Footer, Formulário e páginas de Serviço/Cidade) identificando a origem do CTA (`cta_location`) e contexto (`service_name`, `city_name`).

**Why this priority**: Grande parte das conversões locais ocorre diretamente pelo botão de WhatsApp sem preencher o formulário.

**Independent Test**: Clicar em um `TrackedWhatsAppLink` e verificar o disparo de `gtag('event', 'whatsapp_click', { cta_location, ... })`.

**Acceptance Scenarios**:

1. **Given** um visitante clica no CTA de WhatsApp do Hero, Header, Footer ou Botão Flutuante, **When** o clique ocorre, **Then** dispara `whatsapp_click` com `cta_location` correspondente sem atrasar ou bloquear a abertura do link.

---

### Edge Cases

- **Bloqueador de anúncios / `window.gtag` indisponível:** Funções de tracking verificam `typeof window !== 'undefined' && typeof window.gtag === 'function'` e nunca lançam exceções.
- **Formato inválido de Measurement ID:** `normalizeGaMeasurementId` valida `/^G-[A-Z0-9]+$/i`, impedindo injeção de script malicioso via variável de ambiente.
- **Preservação de Server Components:** Os links de WhatsApp rastreados usam uma folha cliente mínima (`TrackedWhatsAppLink`), mantendo `HeroSection`, `Footer`, `FloatingWhatsApp` e páginas de Serviço/Cidade como React Server Components.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `src/config/site.ts` e `.env.example` DEVEM expor `analytics.gaMeasurementId` lido de `NEXT_PUBLIC_GA_MEASUREMENT_ID` e validado via `/^G-[A-Z0-9]+$/i`.
- **FR-002**: `src/lib/analytics.ts` DEVE fornecer funções puras tipadas (zero `any`): `trackPageView`, `trackQuoteSubmit` (`generate_lead`, zero PII) e `trackWhatsAppClick` (`whatsapp_click`).
- **FR-003**: `src/components/analytics/GoogleAnalytics.tsx` DEVE carregar `gtag.js` com `next/script` (`strategy="afterInteractive"`) somente quando `gaMeasurementId` existir e disparar `page_view` a cada mudança de `usePathname()`.
- **FR-004**: `src/components/analytics/TrackedWhatsAppLink.tsx` DEVE disparar `trackWhatsAppClick` no clique de CTAs de WhatsApp mantendo Server Components nos pais.
- **FR-005**: `QuoteFormSection.tsx` DEVE disparar `trackQuoteSubmit` somente quando `submitQuoteAction` retornar `success: true`.

### Key Entities

- **SiteAnalyticsConfig**: `{ gaMeasurementId?: string }`.
- **QuoteSubmitEvent**: `{ serviceSlug, serviceName, sourcePath }`.
- **WhatsAppClickEvent**: `{ ctaLocation, serviceName?, cityName? }`.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Zero PII (`name`, `whatsapp`, `email`, endereço) trafegada em qualquer evento GA4.
- **SC-002**: Zero regressão em Core Web Vitals (`afterInteractive`, zero scripts carregados quando `NEXT_PUBLIC_GA_MEASUREMENT_ID` estiver vazio).
- **SC-003**: Todos os quality gates (`lint`, `type-check`, `test:coverage >= 90%`, `build`, `test:e2e`) passam integralmente.

---

## Assumptions

- O usuário cadastrará seu ID real `NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"` em `.env.local` (se quiser testar localmente) e nas variáveis de ambiente da Vercel (Production).
