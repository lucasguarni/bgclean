---
description: "Task list for Feature 006 â€” WebMCP, ARD Manifest & MCP HTTP Endpoint"
---

# Tasks: WebMCP, Manifesto ARD (`/.well-known/ard.json`) e `/api/mcp`

- [X] T001 [P] [US2] [US3] [SEO/GEO] Implementar `src/lib/mcp-tools.ts` com os 4 descriptors JSON Schema e `executeMcpTool` validado com Zod
- [X] T002 [P] [US1] [SEO/GEO] Implementar `src/lib/ard.ts` e `src/app/.well-known/ard.json/route.ts` (ARD v0.91 estÃ¡tico + CORS)
- [X] T003 [P] [US3] [FE] Implementar `src/app/api/mcp/route.ts` (`GET` server card + `POST` JSON-RPC 2.0: `initialize`, `ping`, `tools/list`, `tools/call`)
- [X] T004 [P] [US2] [FE] Implementar `src/components/webmcp/WebMcpProvider.tsx` (`document.modelContext ?? navigator.modelContext` com `registerTool` e `unregisterTool`)
- [X] T005 [US1] [US2] [SEO/GEO] Integrar `<link rel="ard">` e `<WebMcpProvider />` em `src/app/layout.tsx`, header HTTP `Link: </.well-known/ard.json>; rel="ard"` em `next.config.ts`, e atualizar `vitest.config.ts`
- [X] T006 [QA] Escrever testes em `tests/unit/mcp-and-ard.test.ts`, `tests/components/webmcp-provider.test.tsx` e `tests/e2e/seo-geo-conversion.spec.ts` e validar todos os quality gates (`lint`, `type-check`, `test:coverage >= 90%`, `build`, `test:e2e`)
