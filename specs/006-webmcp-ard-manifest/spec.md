# Feature Specification: WebMCP, Manifesto ARD (`/.well-known/ard.json`) e Endpoint MCP HTTP (`/api/mcp`)

**Feature Branch**: `006-webmcp-ard-manifest`

**Created**: 2026-12-16

**Status**: Approved (Ready for Implementation)

**Input**: Implementar **WebMCP** no navegador (`document.modelContext` com fallback `navigator.modelContext`), publicar o manifesto **Agentic Resource Discovery (`/.well-known/ard.json`)** (ARD v0.91) com descoberta via `<link rel="ard">` e header HTTP `Link`, e expor o endpoint **MCP HTTP JSON-RPC (`/api/mcp`)** compartilhando 4 ferramentas tipadas (`list_services`, `check_city_coverage`, `get_company_identity`, `prepare_quote_whatsapp`).

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Manifesto ARD (`/.well-known/ard.json`) e Sinais de Descoberta (Priority: P1) 🎯 MVP

Como um agente de IA, crawler ou registry federado descobrindo capacidades da BGClean no domínio oficial, quero encontrar `/.well-known/ard.json` no formato ARD v0.91 (além de `<link rel="ard">` no HTML e header HTTP `Link`) contendo identificadores URN, `representativeQueries` em português para o DDD 17 e links para `/api/mcp` e `/llms.txt`.

**Why this priority**: É a camada padronizada de descoberta (*Agentic Resource Discovery*) para agentes e catálogos de IA em 2026.

**Independent Test**: Requisitar `GET /.well-known/ard.json` (HTTP 200, `application/json`), verificar `$schema`, `entries`, URNs `urn:air:...`, `representativeQueries`, além de `<link rel="ard">` no `<head>` e header `Link` nas respostas.

**Acceptance Scenarios**:

1. **Given** um agente solicita `GET /.well-known/ard.json`, **When** recebe a resposta, **Then** obtém JSON válido conforme ARD v0.91 listando o servidor MCP (`/api/mcp`) e o índice `/llms.txt` com `representativeQueries` regionais (DDD 17).
2. **Given** um crawler acessa `/`, **When** inspeciona o `<head>` e os headers HTTP, **Then** encontra `<link rel="ard" href="/.well-known/ard.json" />` e `Link: </.well-known/ard.json>; rel="ard"`.

---

### User Story 2 - WebMCP no Navegador (`document.modelContext` / `navigator.modelContext`) (Priority: P1)

Como um agente de IA operando em um navegador compatível com WebMCP, quero descobrir e invocar diretamente as 4 tools estruturadas (`list_services`, `check_city_coverage`, `get_company_identity`, `prepare_quote_whatsapp`) sem precisar fazer scraping de DOM.

**Why this priority**: Habilita execução agêntica nativa em navegadores compatíveis com progressive enhancement e zero impacto em navegadores comuns ou no PageSpeed 100.

**Independent Test**: Simular `document.modelContext` e `navigator.modelContext` em testes de componente verificando registro das 4 tools (`registerTool`), execução dos handlers e desregistro (`unregisterTool`) no unmount, além de no-op seguro quando ausente.

**Acceptance Scenarios**:

1. **Given** o navegador expõe `document.modelContext` (ou `navigator.modelContext`), **When** o app monta, **Then** registra as 4 tools com `name`, `description`, `inputSchema` (JSON Schema) e `execute`.
2. **Given** o navegador não suporta WebMCP, **When** a página carrega, **Then** o provider não executa trabalho pesado nem lança erros, preservando PageSpeed 100.

---

### User Story 3 - Endpoint MCP HTTP JSON-RPC (`/api/mcp`) (Priority: P1)

Como um agente de IA externo (sem navegador), quero consultar `GET /api/mcp` (server card) e enviar chamadas JSON-RPC 2.0 `POST /api/mcp` (`initialize`, `ping`, `tools/list`, `tools/call`) executando as mesmas 4 tools validadas por Zod.

**Why this priority**: Permite que agentes headless e clientes MCP remotos consumam os serviços, cobertura DDD 17, identidade oficial e geração de orçamento da BGClean.

**Independent Test**: Enviar `GET /api/mcp` e `POST /api/mcp` (`initialize`, `tools/list`, `tools/call` para cada uma das 4 tools e entradas inválidas), validando respostas JSON-RPC 2.0 conformes.

**Acceptance Scenarios**:

1. **Given** um cliente MCP envia `POST /api/mcp` com `method: "tools/list"`, **When** processado, **Then** retorna as 4 tools com `inputSchema`.
2. **Given** um cliente MCP invoca `check_city_coverage` com `{ "city": "Cedral" }`, **When** processado, **Then** confirma atendimento no DDD 17 e retorna a URL `/atendimento/cedral`.
3. **Given** um cliente MCP invoca `prepare_quote_whatsapp` com dados válidos, **When** processado, **Then** valida com Zod e retorna a URL formatada `https://wa.me/...` sem disparar webhooks ou pop-ups forçados.

---

### Edge Cases

- **JSON inválido ou método JSON-RPC desconhecido em `/api/mcp`:** Retornar códigos JSON-RPC padrão (`-32700` parse error, `-32600` invalid request, `-32601` method not found, `-32602` invalid params).
- **Cidade fora do DDD 17 em `check_city_coverage`:** Retornar resposta estruturada clara (`covered: false`) informando a cobertura exclusiva em São José do Rio Preto e nas 117 cidades do DDD 17.
- **Falha parcial em `registerTool`:** Tratar erros de registro isoladamente sem quebrar a renderização da página.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Criar `src/lib/mcp-tools.ts` centralizando os 4 descriptors JSON Schema e a função pura `executeMcpTool` (usando Zod, zero `any`).
- **FR-002**: Criar `src/lib/ard.ts` e o Route Handler estático `src/app/.well-known/ard.json/route.ts` em conformidade com ARD v0.91.
- **FR-003**: Criar `src/app/api/mcp/route.ts` implementando `GET` (server card) e `POST` (JSON-RPC 2.0: `initialize`, `ping`, `tools/list`, `tools/call`).
- **FR-004**: Criar `src/components/webmcp/WebMcpProvider.tsx` registrando as 4 tools em `document.modelContext ?? navigator.modelContext` com cleanup via `unregisterTool`.
- **FR-005**: Adicionar `<link rel="ard" href="/.well-known/ard.json" />` e `<WebMcpProvider />` em `src/app/layout.tsx`, e header HTTP `Link: </.well-known/ard.json>; rel="ard"` em `next.config.ts`.

### Key Entities

- **McpToolDefinition**: `{ name, description, inputSchema }`.
- **ArdManifest**: `{ $schema, version, publisher, entries: ArdEntry[] }`.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: `GET /.well-known/ard.json` e `GET/POST /api/mcp` respondem HTTP 200 com schemas válidos no build de produção e E2E Playwright.
- **SC-002**: `WebMcpProvider` registra e desregistra as 4 tools corretamente em `document.modelContext` e `navigator.modelContext`, sem impactar PageSpeed ou acessibilidade.
- **SC-003**: Todos os quality gates (`lint`, `type-check`, `test:coverage >= 90%`, `build`, `test:e2e`) passam integralmente.

---

## Assumptions

- `prepare_quote_whatsapp` valida com `quoteRequestSchema` e devolve o link `https://wa.me/...` formatado para confirmação humana, sem disparar `LEAD_WEBHOOK_URL` automaticamente para evitar spam automatizado.
