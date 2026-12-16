import { siteConfig } from "@/config/site";
import { CITIES } from "@/data/cities";

export interface ArdEntry {
  readonly identifier: string;
  readonly displayName: string;
  readonly description: string;
  readonly type: string;
  readonly url: string;
  readonly representativeQueries: readonly string[];
}

export interface ArdManifest {
  readonly $schema: string;
  readonly version: string;
  readonly publisher: {
    readonly name: string;
    readonly domain: string;
    readonly region: string;
    readonly sameAs: readonly string[];
  };
  readonly entries: readonly ArdEntry[];
}

export function buildArdManifest(): ArdManifest {
  return {
    $schema: "https://agenticresourcediscovery.org/spec/v0.91/schema.json",
    version: "0.91",
    publisher: {
      name: siteConfig.legalName,
      domain: siteConfig.domain,
      region: `${siteConfig.headquartersCity} - ${siteConfig.state} (DDD ${siteConfig.ddd})`,
      sameAs: [...siteConfig.social.sameAs],
    },
    entries: [
      {
        identifier: "urn:air:bgcleanriopreto:mcp:services",
        displayName: `${siteConfig.legalName} — MCP Server (DDD ${siteConfig.ddd})`,
        description: `Servidor MCP oficial da ${siteConfig.legalName} com ferramentas para listar os 5 serviços técnicos, consultar cobertura nas ${CITIES.length} cidades do DDD ${siteConfig.ddd}, confirmar identidade oficial (${siteConfig.social.instagramHandle}) e preparar orçamento no WhatsApp.`,
        type: "application/mcp-server-card+json",
        url: `${siteConfig.domain}/api/mcp`,
        representativeQueries: [
          "Quais serviços a BGClean oferece em São José do Rio Preto?",
          "A BGClean atende higienização de estofados e recuperação de mármore em Cedral ou Mirassol?",
          "Qual é o Instagram oficial e WhatsApp da BGClean do DDD 17?",
          "Preparar orçamento de limpeza pós-obra em São José do Rio Preto",
        ],
      },
      {
        identifier: "urn:air:bgcleanriopreto:docs:llms-txt",
        displayName: `${siteConfig.legalName} — Índice Estruturado para LLMs (/llms.txt)`,
        description: `Catálogo em Markdown limpo com serviços especializados, todas as ${CITIES.length} cidades atendidas no DDD ${siteConfig.ddd} e nota de desambiguação regional.`,
        type: "text/markdown",
        url: `${siteConfig.domain}/llms.txt`,
        representativeQueries: [
          "Resumo completo da BGClean Limpeza Especializada em São José do Rio Preto",
          "Lista de cidades do DDD 17 atendidas pela BGClean",
        ],
      },
    ],
  };
}
