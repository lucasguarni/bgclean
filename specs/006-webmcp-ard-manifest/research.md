# Phase 0 Research: WebMCP (W3C 2026) & ARD v0.91

**Feature**: `006-webmcp-ard-manifest` | **Date**: 2026-12-16

1. **WebMCP Compatibility**: A especificação W3C Web Machine Learning CG evoluiu de `navigator.modelContext` (builds experimentais iniciais do Chrome) para `document.modelContext`. Fazer feature-detection em `document.modelContext ?? navigator.modelContext` garante compatibilidade total com ambas as gerações de navegadores sem polyfills pesados.
2. **ARD v0.91 Discovery**: Combinar `/.well-known/ard.json`, `<link rel="ard" href="/.well-known/ard.json" />` no HTML e `Link: </.well-known/ard.json>; rel="ard"` nos headers HTTP cobre os 3 canais principais da hierarquia oficial de descoberta ARD.
3. **Zero Dependência Pesada no Bundle**: Implementar os handlers JSON-RPC 2.0 diretamente em `src/app/api/mcp/route.ts` usando Zod (já instalado) evita adicionar SDKs pesados e mantém `First Load JS` intacto.
