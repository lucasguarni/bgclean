# Requirements Checklist: WebMCP, Manifesto ARD & `/api/mcp`

**Feature**: [spec.md](../spec.md)

- [x] CHK001 Entrevista `grill-me` concluída e artefatos Spec-Kit gerados
- [x] CHK002 `/.well-known/ard.json` conforme ARD v0.91 + `<link rel="ard">` + header HTTP `Link`
- [x] CHK003 `WebMcpProvider` registra/desregistra as 4 tools em `document.modelContext ?? navigator.modelContext`
- [x] CHK004 `/api/mcp` suporta `GET` server card e `POST` JSON-RPC 2.0 (`initialize`, `ping`, `tools/list`, `tools/call`)
- [x] CHK005 Quality gates (`lint`, `type-check`, `test:coverage >= 90%`, `build`, `test:e2e`) aprovados
- [x] CHK006 Autorização humana explícita antes de qualquer `git commit`
