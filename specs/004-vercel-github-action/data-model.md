# Data Model: CI/CD Secrets & Workflow Outputs

**Feature**: `004-vercel-github-action` | **Date**: 2026-12-08

- **Repository Secrets (GitHub Actions)**:
  - `VERCEL_TOKEN`: Personal Access Token criado em Vercel Account Settings → Tokens.
  - `VERCEL_ORG_ID`: `orgId` gerado por `npx vercel link` em `.vercel/project.json`.
  - `VERCEL_PROJECT_ID`: `projectId` gerado por `npx vercel link` em `.vercel/project.json`.
- **Job Outputs**:
  - `deploy-preview.outputs.url`: URL de preview gerada pela Vercel.
  - `deploy-production.outputs.url`: URL de produção gerada pela Vercel.
