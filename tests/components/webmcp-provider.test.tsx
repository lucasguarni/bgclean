import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  WebMcpProvider,
  type WebMcpToolRegistration,
} from "@/components/webmcp/WebMcpProvider";
import { MCP_TOOLS } from "@/lib/mcp-tools";

describe("WebMcpProvider", () => {
  afterEach(() => {
    delete document.modelContext;
    delete navigator.modelContext;
    vi.restoreAllMocks();
  });

  it("renders nothing and degrades gracefully when modelContext is unavailable", () => {
    const { container } = render(<WebMcpProvider />);
    expect(container.firstChild).toBeNull();
  });

  it("registers all 4 tools on document.modelContext, executes handlers, and unregisters on unmount", async () => {
    const registered: WebMcpToolRegistration[] = [];
    const registerTool = vi.fn((tool: WebMcpToolRegistration) => {
      registered.push(tool);
    });
    const unregisterTool = vi.fn();

    document.modelContext = { registerTool, unregisterTool };

    const { unmount } = render(<WebMcpProvider />);
    expect(registerTool).toHaveBeenCalledTimes(MCP_TOOLS.length);

    const cityTool = registered.find((tool) => tool.name === "check_city_coverage");
    expect(cityTool).toBeDefined();
    if (cityTool) {
      const result = await cityTool.execute({ city: "Mirassol" });
      expect(result.structuredContent["covered"]).toBe(true);
    }

    unmount();
    expect(unregisterTool).toHaveBeenCalledTimes(MCP_TOOLS.length);
  });

  it("falls back to navigator.modelContext when document.modelContext is not present", () => {
    const registerTool = vi.fn();
    navigator.modelContext = { registerTool };

    const { unmount } = render(<WebMcpProvider />);
    expect(registerTool).toHaveBeenCalledTimes(MCP_TOOLS.length);
    expect(() => unmount()).not.toThrow();
  });
});
