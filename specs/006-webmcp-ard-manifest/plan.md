# Implementation Plan: WebMCP, Manifesto ARD e Endpoint MCP HTTP

**Branch**: `006-webmcp-ard-manifest` | **Date**: 2026-12-16 | **Spec**: [spec.md](./spec.md)

## Summary
Construir a camada completa de descoberta e execução agêntica da BGClean com **Single Source of Truth** (`src/lib/mcp-tools.ts`) servindo simultaneamente o **WebMCP** no navegador (`WebMcpProvider.tsx`), o endpoint **MCP HTTP JSON-RPC** (`src/app/api/mcp/route.ts`) e o manifesto **ARD v0.91** (`src/app/.well-known/ard.json/route.ts`) com descoberta via `<link rel="ard">` e header HTTP `Link`.

## Technical Context
- **Runtime**: Next.js 15 App Router, React 19, TypeScript strict (zero `any`), Zod
- **Standards**: W3C WebMCP (`document.modelContext` + `navigator.modelContext`), ARD v0.91 (`/.well-known/ard.json`), MCP JSON-RPC 2.0 (`2025-03-26`)
- **Testing**: Vitest (`>= 90%` coverage), React Testing Library, Playwright E2E

## Constitution Check
- **Principles I–XI**: ✅ PASS — Spec-Kit completo (`006-webmcp-ard-manifest`), SOLID (reuso 100% de `mcp-tools.ts`), zero `any`, validação Zod server-side em `/api/mcp`, zero impacto em PageSpeed/LCP/CLS, cobertura >= 90%, zero commit autônomo.

## Project Structure
- `src/lib/mcp-tools.ts`, `src/lib/ard.ts`
- `src/app/.well-known/ard.json/route.ts`
- `src/app/api/mcp/route.ts`
- `src/components/webmcp/WebMcpProvider.tsx`
- `src/app/layout.tsx`, `next.config.ts`, `vitest.config.ts`, `README.md`
- `tests/unit/mcp-and-ard.test.ts`, `tests/components/webmcp-provider.test.tsx`, `tests/e2e/seo-geo-conversion.spec.ts`

## Complexity Tracking
Nenhuma violação à Constitution.
