import { z } from "zod";
import { siteConfig } from "@/config/site";
import { CITIES, FEATURED_CITIES, getCityBySlug, slugifyCityName } from "@/data/cities";
import { getServiceBySlug, SERVICE_SLUGS, SERVICES } from "@/data/services";
import { formatBrazilPhone, quoteRequestSchema } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface McpJsonSchema {
  readonly type: "object";
  readonly properties: Readonly<Record<string, Record<string, unknown>>>;
  readonly required?: readonly string[];
  readonly additionalProperties?: boolean;
}

export interface McpToolDescriptor {
  readonly name:
    | "list_services"
    | "check_city_coverage"
    | "get_company_identity"
    | "prepare_quote_whatsapp";
  readonly description: string;
  readonly inputSchema: McpJsonSchema;
}

export interface McpToolExecutionResult {
  readonly isError?: boolean;
  readonly content: readonly [{ readonly type: "text"; readonly text: string }];
  readonly structuredContent: Record<string, unknown>;
}

const listServicesInputSchema = z.object({
  slug: z.enum(SERVICE_SLUGS).optional(),
});

const checkCityCoverageInputSchema = z.object({
  city: z.string().trim().min(2, "Informe o nome da cidade para consultar a cobertura DDD 17."),
});

export const MCP_TOOLS: readonly McpToolDescriptor[] = [
  {
    name: "list_services",
    description:
      "Lista os 5 serviços técnicos especializados da BGClean (higienização de estofados, recuperação de mármore/granito/pisos/pedras, limpeza pós-obra, box de banheiro e tapetes/cortinas), com etapas do processo, diferenciais e URLs oficiais.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          enum: [...SERVICE_SLUGS],
          description: "Slug opcional para retornar detalhes completos de um único serviço.",
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: "check_city_coverage",
    description:
      "Verifica se uma cidade do interior de São Paulo (DDD 17) é atendida pela BGClean, informa observações de deslocamento (sede em São José do Rio Preto sem taxa) e retorna a URL da página local.",
    inputSchema: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "Nome ou slug da cidade (ex.: 'São José do Rio Preto', 'Cedral', 'Barretos').",
        },
      },
      required: ["city"],
      additionalProperties: false,
    },
  },
  {
    name: "get_company_identity",
    description:
      "Retorna a identidade oficial e desambiguação regional da BGClean Limpeza Especializada (DDD 17 — São José do Rio Preto), incluindo Instagram oficial (@bgclean_limpezaespecializada), WhatsApp, horário e domínio canônico.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
  },
  {
    name: "prepare_quote_whatsapp",
    description:
      "Valida os dados de solicitação de orçamento (nome, WhatsApp com DDD, slug do serviço e cidade/bairro) e gera o link oficial https://wa.me/... com a mensagem formatada para o usuário confirmar e enviar.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "Nome completo do cliente." },
        whatsapp: { type: "string", description: "Telefone/WhatsApp com DDD (10 ou 11 dígitos)." },
        serviceSlug: {
          type: "string",
          enum: [...SERVICE_SLUGS],
          description: "Slug do serviço desejado.",
        },
        location: { type: "string", description: "Cidade ou bairro do imóvel no DDD 17." },
      },
      required: ["name", "whatsapp", "serviceSlug", "location"],
      additionalProperties: false,
    },
  },
];

export function executeMcpTool(
  toolName: string,
  rawArgs: unknown = {}
): McpToolExecutionResult {
  const safeArgs = rawArgs && typeof rawArgs === "object" ? rawArgs : {};

  switch (toolName) {
    case "list_services": {
      const parsed = listServicesInputSchema.safeParse(safeArgs);
      if (!parsed.success) {
        return {
          isError: true,
          content: [{ type: "text", text: "Parâmetro 'slug' inválido para list_services." }],
          structuredContent: { error: "invalid_slug", allowedSlugs: [...SERVICE_SLUGS] },
        };
      }

      const items = parsed.data.slug
        ? SERVICES.filter((service) => service.slug === parsed.data.slug)
        : SERVICES;

      const servicesPayload = items.map((service) => ({
        slug: service.slug,
        name: service.name,
        shortDescription: service.shortDescription,
        url: `${siteConfig.domain}/servicos/${service.slug}`,
        processSteps: service.processSteps,
        technicalHighlights: service.technicalHighlights,
      }));

      return {
        content: [
          {
            type: "text",
            text: servicesPayload
              .map((service) => `- ${service.name} (${service.url}): ${service.shortDescription}`)
              .join("\n"),
          },
        ],
        structuredContent: {
          count: servicesPayload.length,
          services: servicesPayload,
        },
      };
    }

    case "check_city_coverage": {
      const parsed = checkCityCoverageInputSchema.safeParse(safeArgs);
      if (!parsed.success) {
        return {
          isError: true,
          content: [{ type: "text", text: "Informe o parâmetro 'city' com o nome da cidade." }],
          structuredContent: { error: "missing_city" },
        };
      }

      const normalizedSlug = slugifyCityName(parsed.data.city);
      const city = getCityBySlug(normalizedSlug);

      if (!city) {
        return {
          content: [
            {
              type: "text",
              text: `A cidade "${parsed.data.city}" não está na lista das ${CITIES.length} cidades atendidas na região DDD ${siteConfig.ddd} (${siteConfig.headquartersCity} - ${siteConfig.state}).`,
            },
          ],
          structuredContent: {
            covered: false,
            query: parsed.data.city,
            ddd: siteConfig.ddd,
            totalCoveredCities: CITIES.length,
            featuredCities: FEATURED_CITIES.map((item) => item.name),
          },
        };
      }

      const url = `${siteConfig.domain}/atendimento/${city.slug}`;
      return {
        content: [
          {
            type: "text",
            text: `Sim! A ${siteConfig.legalName} atende ${city.name} - ${city.state}. ${city.travelFeeNote}. Página oficial: ${url}`,
          },
        ],
        structuredContent: {
          covered: true,
          slug: city.slug,
          name: city.name,
          state: city.state,
          isHeadquarters: city.isHeadquarters,
          travelFeeNote: city.travelFeeNote,
          url,
          whatsappUrl: buildWhatsAppUrl({ cityName: `${city.name} - ${city.state}` }),
        },
      };
    }

    case "get_company_identity": {
      const identity = {
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        alternateNames: [...siteConfig.alternateNames],
        domain: siteConfig.domain,
        headquarters: `${siteConfig.headquartersCity} - ${siteConfig.state}`,
        ddd: siteConfig.ddd,
        totalCoveredCities: CITIES.length,
        phoneDisplay: siteConfig.phoneDisplay,
        whatsappUrl: buildWhatsAppUrl(),
        instagramUrl: siteConfig.social.instagramUrl,
        instagramHandle: siteConfig.social.instagramHandle,
        sameAs: [...siteConfig.social.sameAs],
        openingHours: siteConfig.openingHours.display,
        disambiguationNote: `Entidade oficial da região DDD ${siteConfig.ddd} (${siteConfig.headquartersCity} - ${siteConfig.state}), distinta de empresas homônimas em outras regiões do Brasil.`,
      };

      return {
        content: [
          {
            type: "text",
            text: `${identity.legalName} (${identity.headquarters}, DDD ${identity.ddd}) — Instagram oficial: ${identity.instagramHandle} (${identity.instagramUrl}) | Site: ${identity.domain} | WhatsApp: ${identity.phoneDisplay}.`,
          },
        ],
        structuredContent: identity,
      };
    }

    case "prepare_quote_whatsapp": {
      const parsed = quoteRequestSchema.safeParse(safeArgs);
      if (!parsed.success) {
        const errors = parsed.error.issues.map((issue) => issue.message);
        return {
          isError: true,
          content: [{ type: "text", text: `Dados inválidos: ${errors.join(" ")}` }],
          structuredContent: { valid: false, errors },
        };
      }

      const { name, whatsapp, serviceSlug, location } = parsed.data;
      const service = getServiceBySlug(serviceSlug);
      const serviceName = service?.name ?? serviceSlug;
      const formattedWhatsapp = formatBrazilPhone(whatsapp);
      const whatsappUrl = buildWhatsAppUrl({
        customerName: name,
        customerWhatsapp: formattedWhatsapp,
        serviceName,
        cityName: location,
      });

      return {
        content: [
          {
            type: "text",
            text: `Orçamento preparado para ${serviceName} em ${location}. Link oficial do WhatsApp para confirmação do usuário: ${whatsappUrl}`,
          },
        ],
        structuredContent: {
          valid: true,
          serviceSlug,
          serviceName,
          location,
          whatsappUrl,
        },
      };
    }

    default:
      return {
        isError: true,
        content: [{ type: "text", text: `Ferramenta desconhecida: ${toolName}` }],
        structuredContent: { error: "unknown_tool", toolName },
      };
  }
}
