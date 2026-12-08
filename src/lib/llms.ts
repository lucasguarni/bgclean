import { siteConfig } from "@/config/site";
import { CITIES, FEATURED_CITIES } from "@/data/cities";
import { SERVICES } from "@/data/services";

export function buildLlmsTxt(): string {
  const serviceLines = SERVICES.map(
    (service) => `- [${service.name}](/servicos/${service.slug}): ${service.llmsDescription}`
  ).join("\n");

  const featuredLines = FEATURED_CITIES.map((city) =>
    city.isHeadquarters
      ? `- [${city.name}](/atendimento/${city.slug}) (Sede / Atendimento sem taxa de deslocamento)`
      : `- [${city.name}](/atendimento/${city.slug})`
  ).join("\n");

  const otherCities = CITIES.filter((city) => !city.featured)
    .map((city) => `[${city.name}](/atendimento/${city.slug})`)
    .join(", ");

  return `# ${siteConfig.name} — Limpeza Técnica e Restauração Especializada

> Empresa especializada em higienização profunda, limpeza pós-obra e restauração de superfícies residenciais e comerciais com atendimento em ${siteConfig.headquartersCity} - ${siteConfig.state} e todas as ${CITIES.length} cidades da região (DDD ${siteConfig.ddd}).

## Serviços Especializados
${serviceLines}

## Principais Cidades Atendidas (Região ${siteConfig.ddd} - ${siteConfig.state})
Atendimento em domicílio e empresas:
${featuredLines}

### Demais Cidades da Região DDD ${siteConfig.ddd}
${otherCities}

## Diferenciais Técnicos
- Equipamentos industriais de alta performance (extratoras profissionais e politrizes).
- Produtos biodegradáveis, registrados na ANVISA, seguros para crianças e animais de estimação.
- Orçamento rápido via WhatsApp (envio de fotos/vídeos) ou visita técnica agendada.

## Contato e Orçamentos
- WhatsApp / Telefone: +55 ${siteConfig.phoneDisplay}
- Horário de Atendimento: ${siteConfig.openingHours.display}
- Solicitação Online: [Página Inicial](/)
`;
}
