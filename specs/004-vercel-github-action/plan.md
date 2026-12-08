# Implementation Plan: Pipeline CI/CD GitHub Actions para Vercel

**Branch**: `004-vercel-github-action` | **Date**: 2026-12-08 | **Spec**: [spec.md](./spec.md)

## Summary
Implementar `.github/workflows/deploy-vercel.yml` com 3 jobs (`quality-gates`, `deploy-preview` e `deploy-production`) usando Node 22, cache de dependências `npm` e browser Playwright Chromium, Vercel CLI oficial (`vercel pull` → `vercel build` → `vercel deploy --prebuilt`), e `vercel.json` direcionado à região `gru1` (São Paulo, Brasil).

## Technical Context
- **CI Platform**: GitHub Actions (`ubuntu-latest`, Node.js 22)
- **Deploy CLI**: `vercel@latest` (oficial)
- **Target Region**: `gru1` (São Paulo, Brasil — menor latência para DDD 17)
- **Secrets**: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`

## Constitution Check
- **Principles I–XI**: ✅ PASS — Spec-Kit completo (`004-vercel-github-action`), todos os quality gates obrigatórios no CI, zero secrets no repositório, zero commit autônomo.

## Project Structure
- `.github/workflows/deploy-vercel.yml`
- `vercel.json`
- `specs/004-vercel-github-action/*`

## Complexity Tracking
Nenhuma violação à Constitution.
