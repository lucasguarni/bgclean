<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/images/logo-bgclean-limpeza-especializada-clara-sao-jose-do-rio-preto.webp" />
    <source media="(prefers-color-scheme: light)" srcset="public/images/logo-bgclean-limpeza-especializada-sao-jose-do-rio-preto.webp" />
    <img alt="BG Clean Limpeza Especializada — São José do Rio Preto e Região (DDD 17)" src="public/images/logo-bgclean-limpeza-especializada-sao-jose-do-rio-preto.webp" width="240" />
  </picture>

  <h1>BG Clean Limpeza Especializada — Plataforma Web (SEO Local DDD 17 &amp; GEO)</h1>

  <p>
    Aplicação web <strong>Next.js Server-Side (RSC + SSG)</strong> de alta conversão para limpeza técnica, higienização profunda e restauração de superfícies em <strong>São José do Rio Preto - SP</strong> e em todas as <strong>117 cidades do DDD 17</strong> — desenvolvida sob <strong>Spec-Driven Development (SDD)</strong> com <strong>GitHub Spec-Kit</strong>.
  </p>

  <p>
    <a href="https://github.com/lucasguarni/bgclean/actions/workflows/deploy-vercel.yml">
      <img src="https://github.com/lucasguarni/bgclean/actions/workflows/deploy-vercel.yml/badge.svg" alt="CI/CD — Deploy BGClean to Vercel" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-15%20App%20Router-0F172A?logo=nextdotjs&logoColor=white" alt="Next.js 15 App Router" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white" alt="TypeScript Strict" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-v4%20(rem)-0284C7?logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Vitest-Coverage%20%3E%3D%2090%25-10B981?logo=vitest&logoColor=white" alt="Vitest Coverage >= 90%" />
    <img src="https://img.shields.io/badge/Playwright-E2E%20%2B%20axe--core-2EAD33?logo=playwright&logoColor=white" alt="Playwright E2E + axe-core" />
    <img src="https://img.shields.io/badge/WCAG-2.2%20AA-006398" alt="WCAG 2.2 AA" />
  </p>

  <p>
    <a href="https://www.instagram.com/bgclean_limpezaespecializada">Instagram Oficial (@bgclean_limpezaespecializada)</a>
    &nbsp;•&nbsp;
    <a href="#arquitetura-de-seo-local-e-geo-llms">SEO &amp; GEO</a>
    &nbsp;•&nbsp;
    <a href="#spec-driven-development-github-spec-kit">Spec-Kit &amp; Agentes</a>
    &nbsp;•&nbsp;
    <a href="#como-rodar-localmente">Como Rodar</a>
    &nbsp;•&nbsp;
    <a href="#pipeline-cicd-e-deploy-vercel">CI/CD Vercel</a>
  </p>
</div>

---

## Visão Geral

A plataforma web da **BG Clean Limpeza Especializada** foi arquitetada com foco absoluto em **SEO Local (DDD 17)**, **GEO (Generative Engine Optimization para ChatGPT, Perplexity, Gemini e Google AI Overviews)**, **Core Web Vitals** (`LCP <= 2.5s`, `CLS = 0`, `INP <= 200ms`), **Acessibilidade WCAG 2.2 Level AA** e **conversão imediata via WhatsApp (CRO)**.

### Serviços Especializados (Core Business)
1. **Higienização de Estofados** — `/servicos/higienizacao-de-estofados`
2. **Recuperação de Mármore, Granito, Pisos e Pedras** — `/servicos/recuperacao-de-marmore`
3. **Limpeza Pós-Obra** — `/servicos/limpeza-pos-obra`
4. **Limpeza e Recuperação de Box de Banheiro** — `/servicos/limpeza-box-banheiro`
5. **Limpeza e Higienização de Tapetes e Cortinas** — `/servicos/limpeza-tapetes-cortinas`

---

## Arquitetura de SEO Local e GEO (LLMs)

Todas as **132 rotas estáticas/SSG** são pré-renderizadas no servidor (`generateStaticParams` + `htmlLimitedBots: /.*/`), garantindo que navegadores, Lighthouse, Googlebot e crawlers de IA recebam HTML completo com `<title>`, `<meta name="description">` e `canonical` sempre dentro do `<head>`.

- **Silos Semânticos sem Canibalização (123 URLs públicas):**
  - `/` — Home focada na cidade âncora (**São José do Rio Preto - SP**) + visão geral dos 5 serviços, comparativo interativo Antes e Depois, diferenciais, depoimentos regionais, FAQ técnico e formulário de orçamento rápido.
  - `/servicos/[slug]` — 5 páginas dedicadas de serviços com protocolo técnico em 4 etapas, FAQ específico e internal linking.
  - `/atendimento/[cidade]` — **117 Landing Pages estáticas** cobrindo todas as cidades do **DDD 17** (de Adolfo a Votuporanga), com 12 cidades principais em destaque no Footer e navegação SSR completa para evitar páginas órfãs.
- **Desambiguação de Entidade Regional & Instagram Oficial:**
  - `HomeAndConstructionBusiness` JSON-LD com `legalName`, `alternateName` (`BGClean São José do Rio Preto`, `BGClean DDD 17`, `@bgclean_limpezaespecializada`), `sameAs`, `logo` (`ImageObject`), `geo` (`GeoCoordinates`), `knowsAbout`, `areaServed` (117 cidades) e `hasOfferCatalog` (5 serviços).
  - `WebSite` JSON-LD vinculado via `@id` à organização + `FAQPage` sincronizado 1:1 com o FAQ em DOM SSR (`<details>/<summary>`) + `BreadcrumbList` nas subpáginas.
  - Verificação bidirecional com `<link rel="me" href="https://www.instagram.com/bgclean_limpezaespecializada" />` no `<head>`, no Footer e na seção Antes e Depois.
- **Endpoints Técnicos para Buscadores e Agentes de IA:**
  - `/robots.txt` — libera explicitamente `*`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot` e `Google-Extended`.
  - `/sitemap.xml` — 123 URLs com prioridades `1.0` (Home), `0.9` (Serviços) e `0.8` (Cidades).
  - `/llms.txt` — índice estático em Markdown limpo sincronizado com `src/config/site.ts`, serviços, 117 cidades e seção de desambiguação regional DDD 17.
- **Performance & Mídia:**
  - Fontes variáveis 100% self-hosted via `next/font/local` (`@fontsource-variable/plus-jakarta-sans` e `@fontsource-variable/inter`, `display: "swap"`), garantindo builds determinísticos sem dependência externa.
  - Imagens `.webp` locais com nomes SEO descritivos (`width`/`height` explícitos, `CLS = 0`) e `fetchPriority="high"` nas imagens LCP do Hero.
  - Unidades CSS/Tailwind padronizadas em `rem` (zero `px`).
- **Conversão (CRO):**
  - Formulário rápido com validação server-side via Next.js Server Action + Zod, máscara `(17) 99999-9999`, disparo opcional e resiliente para webhook (`LEAD_WEBHOOK_URL` com timeout de 3s) e abertura automática do WhatsApp em 1 clique com os dados formatados.

---

## Spec-Driven Development (GitHub Spec-Kit)

O projeto segue rigorosamente **Spec-Driven Development (SDD)** governado por uma Constitution de 11 princípios e 4 agentes especialistas:

- **Governança:** [`.specify/memory/constitution.md`](.specify/memory/constitution.md) (v2.0.0)
- **Diretrizes Canônicas de Negócio, SEO & Design:** [`docs/`](docs/)
- **Agentes Especialistas (`.agents/rules/`):**
  - [`00-spec-orchestrator.md`](.agents/rules/00-spec-orchestrator.md) — Orquestração SDD, templates oficiais e Git Safety (zero commit autônomo)
  - [`01-frontend-nextjs.md`](.agents/rules/01-frontend-nextjs.md) — Next.js App Router, RSC/SSG, SOLID, TypeScript strict, Stitch Design System e `rem`
  - [`02-accessibility.md`](.agents/rules/02-accessibility.md) — WCAG 2.2 Level AA, semântica HTML5, teclado, contraste e `axe-core`
  - [`03-seo-geo-llms.md`](.agents/rules/03-seo-geo-llms.md) — Silos locais DDD 17, GEO/LLMs, JSON-LD, `/llms.txt` e mídia SEO
- **Histórico de Especificações (`specs/`):**
  - [`001-seo-geo-site`](specs/001-seo-geo-site/spec.md) — Plataforma principal Next.js SSR, SEO Local, GEO e formulário CRO
  - [`002-entity-disambiguation-instagram`](specs/002-entity-disambiguation-instagram/spec.md) — Desambiguação regional DDD 17 e sinais oficiais do Instagram
  - [`003-brand-logo-favicon`](specs/003-brand-logo-favicon/spec.md) — Isolamento da logo oficial (padrão + variante clara), favicons e Schema.org `logo`
  - [`004-vercel-github-action`](specs/004-vercel-github-action/spec.md) — Pipeline CI/CD GitHub Actions com quality gates e deploy oficial na Vercel

---

## Stack & Estrutura do Projeto

- **Core:** Next.js 15 (App Router), React 19, TypeScript 5 (`strict: true`), Node.js 22+
- **Estilo:** Tailwind CSS v4 (tokens WCAG AA do Design System Stitch em `rem`), `lucide-react`
- **Validação & Mídia:** Zod, `sharp`, `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/inter`
- **Testes & Qualidade:** ESLint 9, Vitest + `@vitest/coverage-v8` (`>= 90%`), React Testing Library, `vitest-axe`, Playwright + `@axe-core/playwright`

```text
bgclean/
├── .agents/                    # Regras dos agentes especialistas e skills do Spec-Kit
├── .github/workflows/          # Pipeline CI/CD (deploy-vercel.yml)
├── .specify/                   # Constitution v2.0.0, scripts e templates do Spec-Kit
├── docs/                       # Diretrizes de contexto, Design System, SEO/GEO e llms.txt
├── public/images/              # Assets .webp otimizados com nomes SEO descritivos
├── specs/                      # Especificações, planos, contratos, tasks e checklists (001–004)
├── src/
│   ├── actions/                # Server Actions (submit-quote.ts)
│   ├── app/                    # App Router (Home, /servicos/[slug], /atendimento/[cidade], robots, sitemap, llms.txt, favicons)
│   ├── components/             # layout/, sections/, seo/ (JsonLd, Breadcrumbs), ui/
│   ├── config/                 # site.ts (Single Source of Truth da marca e .env)
│   ├── data/                   # services.ts (5), cities.ts (117), before-after.ts, testimonials.ts
│   └── lib/                    # schema.ts, llms.ts, whatsapp.ts, validation.ts
├── tests/
│   ├── unit/                   # Testes unitários (JSON-LD, WhatsApp, Zod, rotas SEO/GEO)
│   ├── components/             # Testes de componentes + acessibilidade (vitest-axe)
│   └── e2e/                    # Testes E2E Playwright + @axe-core/playwright
└── vercel.json                 # Framework Next.js + região gru1 (São Paulo)
```

---

## Como Rodar Localmente

### Pré-requisitos
- **Node.js** `>= 22.14.0`
- **npm** `>= 10`

### 1. Instalar dependências e configurar ambiente
```bash
npm install
cp .env.example .env.local
```

### 2. Ambiente de desenvolvimento
```bash
npm run dev
```
Acesse `http://localhost:3000`.

### 3. Testar o build de produção otimizado (recomendado para Lighthouse)
```bash
npm run build
npm run start
```

---

## Variáveis de Ambiente

Todas as configurações da marca são centralizadas em [`src/config/site.ts`](src/config/site.ts) e documentadas em [`.env.example`](.env.example):

| Variável | Escopo | Descrição |
|---|---|---|
| `NEXT_PUBLIC_BRAND_NAME` | Público | Nome curto da marca (ex.: `BGClean`) |
| `NEXT_PUBLIC_SITE_URL` | Público | Domínio canônico (usado em `canonical`, `sitemap.xml`, JSON-LD e `/llms.txt`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Público | Número do WhatsApp somente dígitos (ex.: `5517999999999`) |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Público | Telefone formatado exibido na UI (ex.: `(17) 99999-9999`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Público | E-mail institucional de contato |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Público | URL oficial do Instagram (`sameAs` e `rel="me"`) |
| `NEXT_PUBLIC_INSTAGRAM_HANDLE` | Público | Handle oficial (ex.: `@bgclean_limpezaespecializada`) |
| `NEXT_PUBLIC_GOOGLE_BUSINESS_URL` | Público *(opcional)* | URL do Google Meu Negócio adicionada automaticamente ao `sameAs` |
| `NEXT_PUBLIC_FACEBOOK_URL` | Público *(opcional)* | URL do Facebook adicionada automaticamente ao `sameAs` |
| `NEXT_PUBLIC_GEO_LAT` / `NEXT_PUBLIC_GEO_LNG` | Público *(opcional)* | Coordenadas geográficas da sede (padrão: São José do Rio Preto - SP) |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Público *(opcional)* | ID do Google Analytics 4 (`G-XXXXXXXXXX`); rastreia `page_view`, `generate_lead` e `whatsapp_click` sem PII |
| `LEAD_WEBHOOK_URL` | **Server-only** *(opcional)* | Webhook (n8n, Make, CRM) acionado pela Server Action de orçamento (timeout 3s) |

---

## Quality Gates & Testes

Todos os gates obrigatórios da Constitution podem ser executados localmente:

```bash
npm run lint           # ESLint (0 erros)
npm run type-check     # TypeScript strict (0 erros)
npm run test:coverage  # Vitest + vitest-axe (cobertura >= 90% em stmts/branches/funcs/lines)
npm run build          # Build de produção Next.js (132 rotas estáticas/SSG)
npm run test:e2e       # Playwright E2E + @axe-core/playwright (porta dedicada 3005)
```

*(Na primeira execução do Playwright em uma máquina nova, rode `npx playwright install chromium`.)*

---

## Pipeline CI/CD e Deploy (Vercel)

O workflow [`.github/workflows/deploy-vercel.yml`](.github/workflows/deploy-vercel.yml) automatiza validação e deploy na região **`gru1` (São Paulo)**:

1. **`quality-gates`:** executa `lint`, `type-check`, `test:coverage` (`>= 90%`), `build` e `test:e2e` (com cache de `npm` e Chromium). Qualquer falha bloqueia o deploy.
2. **`deploy-preview`:** em Pull Requests para `main`, publica um ambiente de Preview na Vercel e comenta a URL diretamente no PR.
3. **`deploy-production`:** em `push` na `main` ou acionamento manual (`workflow_dispatch`), publica o build pré-compilado em produção na Vercel.

### Secrets necessários no GitHub (`Settings → Secrets and variables → Actions`)
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID` *(Team ID na Vercel)*
- `VERCEL_PROJECT_ID`

Consulte o passo a passo completo em [`specs/004-vercel-github-action/quickstart.md`](specs/004-vercel-github-action/quickstart.md).

