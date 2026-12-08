---
description: "Task list for Feature 004 â€” GitHub Actions CI/CD to Vercel"
---

# Tasks: Pipeline CI/CD GitHub Actions para Deploy na Vercel

- [X] T001 [P] [US1] [US2] Criar `.github/workflows/deploy-vercel.yml` com `quality-gates` (lint, type-check, test:coverage, build, Playwright E2E com cache), `deploy-preview` (PRs) e `deploy-production` (main / workflow_dispatch)
- [X] T002 [P] [US1] Criar `vercel.json` com `framework: "nextjs"` e `regions: ["gru1"]` e garantir `.vercel` no `.gitignore`
- [X] T003 [QA] Validar sintaxe YAML/JSON e executar `npm run lint`, `npm run type-check` e `npm run test`
