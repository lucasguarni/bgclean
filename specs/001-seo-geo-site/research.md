# Phase 0 Research: Plataforma Web BGClean (SEO Local DDD 17, GEO & Conversão)

**Feature**: `001-seo-geo-site` | **Date**: 2026-12-08

## 1. Estratégia de Renderização Server-Side (SSG/ISR vs Dynamic SSR)
- **Decisão**: React Server Components (RSC) com pré-renderização estática (`generateStaticParams` / SSG com suporte a ISR) para todas as 13 rotas públicas (`/`, 5 `/servicos/[slug]`, 7 `/atendimento/[cidade]`).
- **Rationale**: Entrega HTML 100% renderizado no servidor para Googlebot e crawlers de IA (`GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`) com TTFB mínimo e `LCP <= 2.5s`, sem custo de cold-start de SSR dinâmico por requisição.
- **Alternativa rejeitada**: `export const dynamic = 'force-dynamic'` em todas as rotas — aumenta latência TTFB sem benefício já que o catálogo de serviços/cidades é estático no MVP.

## 2. Reconciliação das Cidades DDD 17 (`docs/` Consistency)
- **Decisão**: Incluir **7 rotas locais** (`/atendimento/sao-jose-do-rio-preto`, `bady-bassitt`, `mirassol`, `cedral`, `catanduva`, `votuporanga`, `olimpia`), cobrindo `Cedral` conforme `docs/regras_globais_do_projeto_e_contexto.md` e `docs/especifica_o_do_arquivo_llms_txt.md`.
- **Rationale**: Elimina inconsistência entre a lista de cobertura regional e o mapa de URLs locais, garantindo que todas as cidades citadas no `/llms.txt` e no JSON-LD `areaServed` possuam destino navegável.

## 3. Sincronização de `/llms.txt` com `src/config/site.ts`
- **Decisão**: Servir `/llms.txt` via Route Handler estático (`src/app/llms.txt/route.ts` com `export const dynamic = 'force-static'`, `Content-Type: text/plain; charset=utf-8`), gerado por função pura `buildLlmsTxt()` consumindo `siteConfig`, `services` e `cities`.
- **Rationale**: Evita dessincronização manual quando o nome da marca (`BGClean`), domínio ou telefone DDD 17 forem atualizados em `src/config/site.ts` ou `.env`.

## 4. Alinhamento Visual com Stitch (`projects/8308930148891573321`)
- **Decisão**: Adotar integralmente os tokens de cor WCAG AA (`#FFFFFF`, `#F8FAFC`, `#0F172A`, `#0284C7`, `#006398`, `#10B981`/`#002113`), tipografia (`Plus Jakarta Sans` + `Inter`), raios (`6/12/16/24/9999px`) e composição das 6 telas do Stitch, baixando e convertendo os assets visuais para `.webp` local em `public/images/` com nomes SEO descritivos.
- **Rationale**: Garante fidelidade visual imediata com contraste WCAG 2.2 AA verificado e elimina dependência de URLs externas de imagem em produção (`CLS = 0`).

## 5. Estratégia de Testes & Qualidade (Constitution v2.0.0)
- **Decisão**: Vitest + `@vitest/coverage-v8` (>= 90% statements/branches/functions/lines) + React Testing Library + `@testing-library/user-event` + `vitest-axe` para unit/component/accessibility, e Playwright + `@axe-core/playwright` para E2E.
- **Rationale**: Cumpre integralmente os Principles VI e VII da Constitution v2.0.0 garantindo zero regressões de SEO, JSON-LD, acessibilidade e conversão.
