import { z } from "zod";
import { siteConfig } from "@/config/site";
import { executeMcpTool, MCP_TOOLS } from "@/lib/mcp-tools";

const MCP_PROTOCOL_VERSION = "2025-03-26";

const jsonRpcRequestSchema = z.object({
  jsonrpc: z.literal("2.0"),
  id: z.union([z.string(), z.number(), z.null()]).optional(),
  method: z.string().min(1),
  params: z.record(z.unknown()).optional(),
});

const CORS_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
} as const;

function jsonRpcSuccess(id: string | number | null | undefined, result: unknown): Response {
  return new Response(
    JSON.stringify({
      jsonrpc: "2.0",
      id: id ?? null,
      result,
    }),
    { status: 200, headers: CORS_HEADERS }
  );
}

function jsonRpcError(
  id: string | number | null | undefined,
  code: number,
  message: string,
  status = 200
): Response {
  return new Response(
    JSON.stringify({
      jsonrpc: "2.0",
      id: id ?? null,
      error: { code, message },
    }),
    { status, headers: CORS_HEADERS }
  );
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export function GET(): Response {
  return new Response(
    JSON.stringify(
      {
        name: "bgclean-ddd17-mcp",
        displayName: `${siteConfig.legalName} MCP Server`,
        version: "1.0.0",
        protocolVersion: MCP_PROTOCOL_VERSION,
        endpoint: `${siteConfig.domain}/api/mcp`,
        ardManifest: `${siteConfig.domain}/.well-known/ard.json`,
        capabilities: {
          tools: {},
        },
        tools: MCP_TOOLS,
      },
      null,
      2
    ),
    { status: 200, headers: CORS_HEADERS }
  );
}

export async function POST(request: Request): Promise<Response> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return jsonRpcError(null, -32700, "Parse error: invalid JSON payload.", 400);
  }

  const parsed = jsonRpcRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return jsonRpcError(null, -32600, "Invalid Request: expected JSON-RPC 2.0 object.", 400);
  }

  const { id, method, params } = parsed.data;

  switch (method) {
    case "initialize":
      return jsonRpcSuccess(id, {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: {
          tools: {},
        },
        serverInfo: {
          name: "bgclean-ddd17-mcp",
          version: "1.0.0",
        },
      });

    case "ping":
      return jsonRpcSuccess(id, {});

    case "tools/list":
      return jsonRpcSuccess(id, {
        tools: MCP_TOOLS,
      });

    case "tools/call": {
      const toolName = typeof params?.name === "string" ? params.name : "";
      if (!toolName) {
        return jsonRpcError(id, -32602, "Invalid params: 'name' is required.");
      }

      const knownTool = MCP_TOOLS.some((tool) => tool.name === toolName);
      if (!knownTool) {
        return jsonRpcError(id, -32602, `Invalid params: unknown tool '${toolName}'.`);
      }

      const execution = executeMcpTool(toolName, params?.arguments);
      return jsonRpcSuccess(id, execution);
    }

    default:
      return jsonRpcError(id, -32601, `Method not found: ${method}`);
  }
}
