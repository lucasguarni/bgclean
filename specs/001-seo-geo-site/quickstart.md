# Developer & Verification Quickstart: BGClean

**Feature**: `001-seo-geo-site` | **Date**: 2026-12-08

## 1. Pré-requisitos
- Node.js `>= 22.14.0`
- `npm`
- Variáveis de ambiente (copiar `.env.example` para `.env.local` se desejar sobrescrever placeholders):
  - `NEXT_PUBLIC_BRAND_NAME="BGClean"`
  - `NEXT_PUBLIC_SITE_URL="https://bgclean.com.br"`
  - `NEXT_PUBLIC_WHATSAPP_NUMBER="5517999999999"`
  - `LEAD_WEBHOOK_URL=""` *(opcional, server-only)*

## 2. Comandos Principais
```powershell
# Instalar dependências
npm install

# Desenvolvimento local
npm run dev

# Quality Gates obrigatórios (Constitution v2.0.0)
npm run lint
npm run type-check
npm run test:coverage
npm run build
npm run test:e2e
```

## 3. Verificação Manual de SEO, GEO & Acessibilidade
1. Rodar `npm run build` e `npm run start`.
2. Validar endpoints técnicos:
   - `http://localhost:3000/robots.txt` (verificar `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended` e `Sitemap`).
   - `http://localhost:3000/sitemap.xml` (verificar 13 URLs com prioridades `1.0`, `0.9`, `0.8`).
   - `http://localhost:3000/llms.txt` (verificar Markdown limpo com 5 serviços e 7 cidades).
3. Inspecionar HTML SSR de `/`, `/servicos/recuperacao-de-marmore` e `/atendimento/cedral`:
   - Exatamente 1 `<h1>` por página.
   - Blocos `<script type="application/ld+json">` contendo `HomeAndConstructionBusiness`, `FAQPage` e `BreadcrumbList`.
   - Respostas do FAQ presentes no HTML bruto (40–60 palavras).
4. Realizar navegação completa apenas por teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`, setas no slider Antes/Depois).
