# Quickstart & Verification: Service Pages Local SEO Depth

## Local Development
```powershell
npm run dev
```
Visit `http://localhost:3000/servicos/limpeza-pos-obra` and the other 4 service routes to verify:
- Dual city naming (`"Rio Preto"` and `"São José do Rio Preto"`) in `<title>`, `<h1>`, visible copy, and `Service` JSON-LD.
- Technical checklist cards, accessible comparison table, property profiles, and expanded FAQs.

## Quality Gates
```powershell
npm run lint
npm run type-check
npm run test:coverage
npm run build
npm run test:e2e
```
All 5 commands MUST pass with zero errors, `>= 90%` coverage, and 0 WCAG 2.2 AA violations.
