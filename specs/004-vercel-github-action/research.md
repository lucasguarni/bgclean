# Phase 0 Research: GitHub Actions + Vercel CLI Oficial

**Feature**: `004-vercel-github-action` | **Date**: 2026-12-08

1. **Vercel CLI Oficial vs Actions de Terceiros**: A própria documentação oficial da Vercel recomenda usar `vercel pull` + `vercel build` + `vercel deploy --prebuilt` diretamente via `npx vercel` ou `npm i -g vercel@latest`, eliminando risco de supply-chain de actions de terceiros.
2. **Cache do Playwright**: Cachear `~/.cache/ms-playwright` com chave baseada em `hashFiles('package-lock.json')` reduz o tempo de CI em ~40–60s por execução.
3. **Região `gru1` (São Paulo)**: Configurar `"regions": ["gru1"]` em `vercel.json` garante que a Server Action `submitQuoteAction` e as requisições dinâmicas rodem em São Paulo, reduzindo drasticamente a latência para clientes no DDD 17.
