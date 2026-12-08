# Requirements & Quality Checklist: Plataforma Web BGClean

**Purpose**: Validar completude dos requisitos, conformidade com Constitution v2.0.0, SEO Local (DDD 17), GEO/LLMs, WCAG 2.2 AA e qualidade de testes antes e durante a implementação.
**Created**: 2026-12-08
**Feature**: [spec.md](../spec.md)

## Spec-Kit & SDD Completeness

- [x] CHK001 Entrevista pré-especificação (`grill-me`) concluída e decisões arquiteturais confirmadas
- [x] CHK002 Conjunto completo de artefatos Spec-Kit presente (`spec.md`, `plan.md`, `research.md`, `data-model.md`, `quickstart.md`, `contracts/`, `tasks.md`, `checklists/requirements.md`)
- [x] CHK003 Constitution v2.0.0 e agentes em `.agents/rules/` (`00` a `03`) sincronizados com `./docs/`

## SEO Local (DDD 17) & GEO / LLMs

- [x] CHK004 Todas as 13 rotas públicas (`/`, 5 `/servicos/*`, 7 `/atendimento/*` incluindo Cedral) pré-renderizadas via SSG/ISR com exatamente 1 `<h1>` e metadata/canonical únicos
- [x] CHK005 JSON-LD `HomeAndConstructionBusiness`, `FAQPage` (sincronizado 1:1 com DOM SSR) e `BreadcrumbList` validados em todas as rotas aplicáveis
- [x] CHK006 `/robots.txt` libera `*`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot` e `Google-Extended`
- [x] CHK007 `/sitemap.xml` lista 13 URLs com prioridades `1.0`, `0.9` e `0.8`
- [x] CHK008 `/llms.txt` responde HTTP 200 sincronizado com `src/config/site.ts`, `services` e `cities`
- [x] CHK009 Todas as imagens em `public/images/` estão em `.webp` com nomes SEO descritivos e `alt` técnico + cidade

## Design System (Stitch), CRO & Acessibilidade (WCAG 2.2 AA)

- [x] CHK010 Paleta, tipografia (`Plus Jakarta Sans` + `Inter`), raios e espaçamentos fiéis ao Stitch `projects/8308930148891573321`
- [x] CHK011 Todos os CTAs de WhatsApp usam `buildWhatsAppUrl` com mensagem dinâmica (serviço + cidade)
- [x] CHK012 Formulário de orçamento cobre estados Loading, Error, Default e Success com máscara `(17) 99999-9999`, validação Zod server-side e resiliência a falhas de `LEAD_WEBHOOK_URL`
- [x] CHK013 Auditoria `axe-core` sem violações críticas/sérias (Vitest + Playwright) — auditoria manual de teclado recomendada em revisão humana

## Quality Gates & Git Safety

- [x] CHK014 `npm run lint` e `npm run type-check` passam com zero erros
- [x] CHK015 `npm run test:coverage` passa com `>= 90%` em statements, branches, functions e lines
- [x] CHK016 `npm run test:e2e` (Playwright) e `npm run build` passam sem falhas
- [x] CHK017 Autorização humana explícita obtida antes de qualquer `git commit`

## Notes

- Marcar itens como `[x]` somente após verificação empírica.
- Não reivindicar conformidade WCAG 2.2 AA apenas por testes automatizados; registrar auditoria manual de teclado.
