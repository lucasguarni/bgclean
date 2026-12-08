# Canonical Contracts: Server Action, SEO/GEO Endpoints & JSON-LD

**Feature**: `001-seo-geo-site` | **Synchronized With**: `./docs/`

## 1. Server Action Contract: `submitQuoteAction`
- **Location**: `src/actions/submit-quote.ts` (`'use server'`)
- **Request Payload** (validado via Zod `quoteRequestSchema`):
  - `name`: `string` (2–100 chars, trimmed)
  - `whatsapp`: `string` (10 ou 11 dígitos após sanitização, máscara UI `(17) 99999-9999`)
  - `serviceSlug`: enum (`higienizacao-de-estofados` | `recuperacao-de-marmore` | `limpeza-pos-obra` | `limpeza-box-banheiro` | `limpeza-tapetes-cortinas`)
  - `location`: `string` (2–120 chars, cidade/bairro)
  - `sourcePath`: `string` (opcional)
- **Outbound Optional Webhook** (`process.env.LEAD_WEBHOOK_URL`, server-only):
  - `POST` JSON `{ name, whatsapp, serviceSlug, serviceName, location, sourcePath, submittedAt }`
  - Timeout máximo: `3000ms` (`AbortSignal.timeout(3000)`). Falhas nunca bloqueiam o retorno de sucesso ao usuário e nunca vazam stack traces ao cliente.
- **Response Contract**:
  - Sucesso: `{ success: true, whatsappUrl: "https://wa.me/...", webhookDelivered: boolean }`
  - Erro de validação: `{ success: false, fieldErrors: Partial<Record<FieldName, string>>, message: string }`

## 2. SEO & GEO HTTP Endpoints Contract

### `GET /robots.txt` (`src/app/robots.ts`)
- Status `200`, `text/plain`
- Deve conter `Allow: /` para `*`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended` e diretiva `Sitemap: <siteConfig.domain>/sitemap.xml`.

### `GET /sitemap.xml` (`src/app/sitemap.ts`)
- Status `200`, `application/xml`
- Exatamente 13 URLs:
  - `/` → `priority: 1.0`
  - 5 rotas `/servicos/[slug]` → `priority: 0.9`
  - 7 rotas `/atendimento/[cidade]` → `priority: 0.8`

### `GET /llms.txt` (`src/app/llms.txt/route.ts`)
- Status `200`, `text/plain; charset=utf-8` (`force-static`)
- Estrutura Markdown idêntica a `docs/especifica_o_do_arquivo_llms_txt.md`, populada a partir de `siteConfig`, `services` e `cities`.

## 3. JSON-LD Contract (`application/ld+json`)
- Serialização segura escapando `<` como `\u003c`.
- **Home (`/`)**: `HomeAndConstructionBusiness` + `FAQPage`.
- **Serviços (`/servicos/[slug]`)**: `HomeAndConstructionBusiness` + `FAQPage` + `BreadcrumbList` (`Início > Serviços > <Serviço>`).
- **Cidades (`/atendimento/[cidade]`)**: `HomeAndConstructionBusiness` + `FAQPage` + `BreadcrumbList` (`Início > Atendimento > <Cidade>`).
