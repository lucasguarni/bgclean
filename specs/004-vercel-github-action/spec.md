# Feature Specification: Pipeline CI/CD GitHub Actions para Deploy na Vercel

**Feature Branch**: `004-vercel-github-action`

**Created**: 2026-12-08

**Status**: Approved (Ready for Implementation)

**Input**: Criar GitHub Action oficial para validar todos os quality gates da Constitution v2.0.0 (`lint`, `type-check`, `test:coverage >= 90%`, `build`, Playwright E2E + axe-core) e publicar a aplicação BGClean na Vercel via Vercel CLI oficial (`vercel pull` + `vercel build` + `vercel deploy --prebuilt`), com Preview em Pull Requests para `main`, Produção no push na `main` e gatilho manual (`workflow_dispatch`).

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Deploy Automático de Produção na `main` com Quality Gates (Priority: P1) 🎯 MVP

Como mantenedor da BGClean, quero que todo `push` na branch `main` (ou acionamento manual via `workflow_dispatch`) execute integralmente os quality gates (`lint`, `type-check`, `test:coverage >= 90%`, `build` e `test:e2e`) e, somente se 100% passarem, publique automaticamente em produção na Vercel (região `gru1` — São Paulo).

**Why this priority**: Garante entregas contínuas seguras em produção sem nunca subir código quebrado, sem cobertura ou com regressão de SEO/WCAG.

**Independent Test**: Acionar o workflow via `push` na `main` ou `workflow_dispatch` com os 3 secrets configurados (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`) e verificar a conclusão do job `quality-gates` seguido do job `deploy-production` com URL publicada no Step Summary.

**Acceptance Scenarios**:

1. **Given** um push na branch `main` com código válido, **When** o workflow executa, **Then** o job `quality-gates` aprova `lint`, `type-check`, `test:coverage`, `build` e `test:e2e` e dispara `deploy-production` via `vercel pull --environment=production`, `vercel build --prod` e `vercel deploy --prebuilt --prod`.
2. **Given** qualquer falha em lint, TypeScript, cobertura < 90%, build ou Playwright/axe, **When** `quality-gates` falha, **Then** os jobs de deploy NÃO são executados.

---

### User Story 2 - Deploy de Preview Automático em Pull Requests (Priority: P1)

Como mantenedor revisando um Pull Request direcionado à `main`, quero receber automaticamente uma URL de Preview na Vercel (comentada no PR e no Step Summary) somente após a aprovação dos quality gates.

**Why this priority**: Permite validação visual, de Lighthouse e de conversão em ambiente real da Vercel antes de fazer merge na `main`.

**Independent Test**: Abrir um Pull Request para `main` e verificar que `quality-gates` passa, `deploy-preview` publica o ambiente de preview e registra a URL no PR e no Step Summary.

**Acceptance Scenarios**:

1. **Given** um PR aberto contra `main`, **When** `quality-gates` passa, **Then** `deploy-preview` publica via `vercel pull --environment=preview`, `vercel build` e `vercel deploy --prebuilt` e comenta a URL no PR.
2. **Given** novos commits são enviados rapidamente no mesmo PR, **When** um novo run inicia, **Then** o run anterior do mesmo PR é cancelado (`cancel-in-progress: true`), enquanto runs de produção na `main` nunca são cancelados.

---

### Edge Cases

- **Secrets ausentes:** O workflow deve falhar rapidamente com mensagem clara se `VERCEL_TOKEN`, `VERCEL_ORG_ID` ou `VERCEL_PROJECT_ID` não estiverem configurados nos secrets do repositório.
- **Permissões mínimas:** O workflow deve declarar explicitamente `permissions` mínimas (`contents: read`, `pull-requests: write`).
- **Região de execução (Latência DDD 17):** `vercel.json` deve fixar `regions: ["gru1"]` (São Paulo, Brasil) para latência mínima de Server Actions e TTFB no interior de SP.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Criar `.github/workflows/deploy-vercel.yml` com gatilhos `push` (`main`), `pull_request` (`main`) e `workflow_dispatch`.
- **FR-002**: O job `quality-gates` DEVE executar Node 22 com cache `npm`, cache do Chromium do Playwright e rodar `npm ci`, `npm run lint`, `npm run type-check`, `npm run test:coverage`, `npm run build` e `npm run test:e2e`.
- **FR-003**: Os jobs `deploy-preview` (em PR) e `deploy-production` (em push `main` / `workflow_dispatch`) DEVEM depender de `quality-gates` (`needs: quality-gates`) e utilizar a Vercel CLI oficial (`vercel pull`, `vercel build`, `vercel deploy --prebuilt`) com `VERCEL_TOKEN`, `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID`.
- **FR-004**: Criar `vercel.json` configurando `framework: "nextjs"` e `regions: ["gru1"]` (São Paulo).
- **FR-005**: Documentar passo a passo em `quickstart.md` como gerar os 3 secrets da Vercel e configurar as variáveis de ambiente (`NEXT_PUBLIC_*` e `LEAD_WEBHOOK_URL`) no painel da Vercel.

### Key Entities

- **GitHub Secrets**: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
- **Workflow Jobs**: `quality-gates`, `deploy-preview`, `deploy-production`.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `.github/workflows/deploy-vercel.yml` e `vercel.json` são sintaticamente válidos e aderentes às boas práticas de segurança (permissões mínimas, zero secrets hardcoded, concurrency segura).
- **SC-002**: Todos os quality gates locais (`lint`, `type-check`, `test:coverage`) permanecem 100% verdes após a adição dos arquivos de CI/CD.

---

## Assumptions

- O usuário criará o projeto na Vercel (desabilitando ou mantendo o auto-deploy nativo conforme preferência; recomendado desabilitar o Git Integration deploy automático na Vercel para que o deploy ocorra exclusivamente após os quality gates da GitHub Action) e cadastrará os 3 secrets em `Settings > Secrets and variables > Actions` no GitHub.
