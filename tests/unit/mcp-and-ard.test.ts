import { describe, expect, it } from "vitest";
import { GET as getArdRoute } from "@/app/.well-known/ard.json/route";
import {
  GET as getMcpRoute,
  OPTIONS as optionsMcpRoute,
  POST as postMcpRoute,
} from "@/app/api/mcp/route";
import { siteConfig } from "@/config/site";
import { buildArdManifest } from "@/lib/ard";
import { executeMcpTool, MCP_TOOLS } from "@/lib/mcp-tools";

describe("MCP tools & ARD v0.91 manifest", () => {
  it("lists all 5 services or filters by valid slug and rejects invalid slug", () => {
    const all = executeMcpTool("list_services");
    expect(all.isError).toBeUndefined();
    expect(all.structuredContent["count"]).toBe(5);

    const single = executeMcpTool("list_services", { slug: "limpeza-pos-obra" });
    expect(single.structuredContent["count"]).toBe(1);

    const invalid = executeMcpTool("list_services", { slug: "nao-existe" });
    expect(invalid.isError).toBe(true);
  });

  it("checks city coverage across DDD 17 including accents, non-DDD17 and missing param", () => {
    const covered = executeMcpTool("check_city_coverage", { city: "São José do Rio Preto" });
    expect(covered.structuredContent["covered"]).toBe(true);
    expect(covered.structuredContent["isHeadquarters"]).toBe(true);

    const cedral = executeMcpTool("check_city_coverage", { city: "Cedral" });
    expect(cedral.structuredContent["covered"]).toBe(true);
    expect(cedral.structuredContent["url"]).toBe(`${siteConfig.domain}/atendimento/cedral`);

    const outside = executeMcpTool("check_city_coverage", { city: "Curitiba" });
    expect(outside.structuredContent["covered"]).toBe(false);

    const missing = executeMcpTool("check_city_coverage", {});
    expect(missing.isError).toBe(true);
  });

  it("returns official company identity with DDD 17 disambiguation and Instagram", () => {
    const res = executeMcpTool("get_company_identity");
    expect(res.isError).toBeUndefined();
    expect(res.structuredContent["instagramUrl"]).toBe(siteConfig.social.instagramUrl);
    expect(res.structuredContent["ddd"]).toBe("17");
  });

  it("prepares validated WhatsApp quote URL and rejects invalid payloads", () => {
    const valid = executeMcpTool("prepare_quote_whatsapp", {
      name: "Mariana Oliveira",
      whatsapp: "(17) 99999-8888",
      serviceSlug: "higienizacao-de-estofados",
      location: "Damha - Rio Preto",
    });
    expect(valid.isError).toBeUndefined();
    expect(valid.structuredContent["valid"]).toBe(true);
    expect(String(valid.structuredContent["whatsappUrl"])).toContain("https://wa.me/");

    const invalid = executeMcpTool("prepare_quote_whatsapp", {
      name: "A",
      whatsapp: "123",
      serviceSlug: "invalido",
      location: "",
    });
    expect(invalid.isError).toBe(true);

    const unknown = executeMcpTool("unknown_tool");
    expect(unknown.isError).toBe(true);
  });

  it("serves /.well-known/ard.json conforming to ARD v0.91", async () => {
    const res = getArdRoute();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("application/json");
    expect(res.headers.get("Access-Control-Allow-Origin")).toBe("*");

    const body = (await res.json()) as ReturnType<typeof buildArdManifest>;
    expect(body.$schema).toBe("https://agenticresourcediscovery.org/spec/v0.91/schema.json");
    expect(body.entries).toHaveLength(2);
    expect(body.entries[0]?.identifier).toBe("urn:air:bgcleanriopreto:mcp:services");
    expect(body.entries[0]?.url).toBe(`${siteConfig.domain}/api/mcp`);
  });

  it("handles GET, OPTIONS, and POST JSON-RPC 2.0 on /api/mcp", async () => {
    expect(optionsMcpRoute().status).toBe(204);

    const cardRes = getMcpRoute();
    expect(cardRes.status).toBe(200);
    const card = (await cardRes.json()) as { tools: unknown[]; name: string };
    expect(card.name).toBe("bgclean-ddd17-mcp");
    expect(card.tools).toHaveLength(MCP_TOOLS.length);

    const initRes = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize" }),
      })
    );
    const initJson = (await initRes.json()) as { result: { serverInfo: { name: string } } };
    expect(initJson.result.serverInfo.name).toBe("bgclean-ddd17-mcp");

    const pingRes = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "ping" }),
      })
    );
    expect(pingRes.status).toBe(200);

    const listRes = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "2.0", id: 3, method: "tools/list" }),
      })
    );
    const listJson = (await listRes.json()) as { result: { tools: unknown[] } };
    expect(listJson.result.tools).toHaveLength(4);

    const callRes = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 4,
          method: "tools/call",
          params: { name: "check_city_coverage", arguments: { city: "Barretos" } },
        }),
      })
    );
    const callJson = (await callRes.json()) as {
      result: { structuredContent: { covered: boolean } };
    };
    expect(callJson.result.structuredContent.covered).toBe(true);

    // Error paths
    const parseErr = await postMcpRoute(
      new Request("https://example.com/api/mcp", { method: "POST", body: "{invalid" })
    );
    expect(parseErr.status).toBe(400);

    const invalidReq = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "1.0" }),
      })
    );
    expect(invalidReq.status).toBe(400);

    const unknownMethod = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "2.0", id: 5, method: "unknown/method" }),
      })
    );
    const unknownMethodJson = (await unknownMethod.json()) as { error: { code: number } };
    expect(unknownMethodJson.error.code).toBe(-32601);

    const missingToolName = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "2.0", id: 6, method: "tools/call", params: {} }),
      })
    );
    const missingToolJson = (await missingToolName.json()) as { error: { code: number } };
    expect(missingToolJson.error.code).toBe(-32602);

    const unknownToolName = await postMcpRoute(
      new Request("https://example.com/api/mcp", {
        method: "POST",
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 7,
          method: "tools/call",
          params: { name: "does_not_exist" },
        }),
      })
    );
    const unknownToolJson = (await unknownToolName.json()) as { error: { code: number } };
    expect(unknownToolJson.error.code).toBe(-32602);
  });
});
