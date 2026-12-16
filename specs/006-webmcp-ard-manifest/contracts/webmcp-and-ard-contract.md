# Contract: WebMCP, ARD v0.91 & MCP HTTP JSON-RPC 2.0

- **`GET /.well-known/ard.json`**: HTTP 200, `application/json; charset=utf-8`, `Access-Control-Allow-Origin: *`, `$schema: "https://agenticresourcediscovery.org/spec/v0.91/schema.json"`, `entries[]` com `identifier`, `displayName`, `type`, `url`, `representativeQueries`.
- **`GET /api/mcp`**: HTTP 200, `application/json`, server card com `name`, `version`, `protocolVersion`, `endpoint`, `tools[]`.
- **`POST /api/mcp`**: JSON-RPC 2.0 (`initialize`, `ping`, `tools/list`, `tools/call`).
- **WebMCP Browser API**: `registerTool` / `unregisterTool` em `document.modelContext ?? navigator.modelContext`.
