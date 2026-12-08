# Contract: GitHub Actions Vercel Deployment Workflow

- **File**: `.github/workflows/deploy-vercel.yml`
- **Triggers**: `push` (`main`), `pull_request` (`main`), `workflow_dispatch`
- **Jobs**:
  1. `quality-gates`: `npm ci`, `npm run lint`, `npm run type-check`, `npm run test:coverage`, `npm run build`, `npm run test:e2e`
  2. `deploy-preview`: `needs: quality-gates`, `if: github.event_name == 'pull_request'`
  3. `deploy-production`: `needs: quality-gates`, `if: github.event_name == 'push' || github.event_name == 'workflow_dispatch'`
- **Vercel Config**: `vercel.json` com `framework: "nextjs"` e `regions: ["gru1"]`.
