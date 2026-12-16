# Data Model: WebMCP Tools & ARD v0.91 Manifest

**Feature**: `006-webmcp-ard-manifest` | **Date**: 2026-12-16

- **4 Tools (`MCP_TOOLS`)**:
  1. `list_services` — sem parâmetros obrigatórios (opcional `slug`)
  2. `check_city_coverage` — `{ city: string }`
  3. `get_company_identity` — sem parâmetros
  4. `prepare_quote_whatsapp` — `{ name, whatsapp, serviceSlug, location }` (validado por `quoteRequestSchema`)
- **ARD v0.91 Entries**:
  1. `urn:air:bgcleanriopreto:mcp:services` (`type: "application/mcp-server-card+json"`, `url: "<domain>/api/mcp"`)
  2. `urn:air:bgcleanriopreto:docs:llms-txt` (`type: "text/markdown"`, `url: "<domain>/llms.txt"`)
