"use client";

import { useEffect } from "react";
import {
  executeMcpTool,
  MCP_TOOLS,
  type McpJsonSchema,
  type McpToolExecutionResult,
} from "@/lib/mcp-tools";

export interface WebMcpToolRegistration {
  readonly name: string;
  readonly description: string;
  readonly inputSchema: McpJsonSchema;
  readonly execute: (args: unknown) => Promise<McpToolExecutionResult>;
}

export interface WebMcpModelContext {
  registerTool: (tool: WebMcpToolRegistration) => Promise<void> | void;
  unregisterTool?: (name: string) => Promise<void> | void;
}

declare global {
  interface Document {
    modelContext?: WebMcpModelContext;
  }

  interface Navigator {
    modelContext?: WebMcpModelContext;
  }
}

function getModelContext(): WebMcpModelContext | undefined {
  if (typeof document !== "undefined" && document.modelContext) {
    return document.modelContext;
  }
  if (typeof navigator !== "undefined" && navigator.modelContext) {
    return navigator.modelContext;
  }
  return undefined;
}

export function WebMcpProvider() {
  useEffect(() => {
    const modelContext = getModelContext();
    if (!modelContext || typeof modelContext.registerTool !== "function") {
      return;
    }

    const registeredNames: string[] = [];

    for (const tool of MCP_TOOLS) {
      try {
        void Promise.resolve(
          modelContext.registerTool({
            name: tool.name,
            description: tool.description,
            inputSchema: tool.inputSchema,
            execute: async (args: unknown) => executeMcpTool(tool.name, args),
          })
        ).catch(() => {
          // Ignore duplicate or browser-rejected tool registrations silently
        });
        registeredNames.push(tool.name);
      } catch {
        // Progressive enhancement: never break human UX
      }
    }

    return () => {
      if (typeof modelContext.unregisterTool !== "function") {
        return;
      }
      for (const name of registeredNames) {
        try {
          void Promise.resolve(modelContext.unregisterTool(name)).catch(() => {
            // Ignore cleanup errors
          });
        } catch {
          // Ignore synchronous cleanup errors
        }
      }
    };
  }, []);

  return null;
}
