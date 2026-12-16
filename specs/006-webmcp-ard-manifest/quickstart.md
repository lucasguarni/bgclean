# Quickstart: Testando WebMCP, ARD e `/api/mcp`

## 1. Consultar Manifesto ARD
```powershell
Invoke-RestMethod "http://localhost:3000/.well-known/ard.json"
```

## 2. Consultar Server Card MCP (`GET /api/mcp`) e `tools/list` (`POST /api/mcp`)
```powershell
Invoke-RestMethod "http://localhost:3000/api/mcp"
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/mcp" -ContentType "application/json" -Body '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

## 3. Testar WebMCP no Chrome
Com a flag `#enable-webmcp-testing` ativa no Chrome, acesse o site e verifique as 4 tools registradas (`list_services`, `check_city_coverage`, `get_company_identity`, `prepare_quote_whatsapp`).
