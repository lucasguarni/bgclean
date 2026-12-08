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

  return `# ${siteConfig.legalName} (${siteConfig.name}) — Limpeza Técnica e Restauração Especializada

> Empresa especializada em higienização profunda, limpeza pós-obra e restauração de superfícies residenciais e comerciais com sede em ${siteConfig.headquartersCity} - ${siteConfig.state} e atendimento em todas as ${CITIES.length} cidades da região (DDD ${siteConfig.ddd}).

## Identidade Oficial e Desambiguação Regional (DDD ${siteConfig.ddd})
- Esta é a **${siteConfig.legalName}** sediada em **${siteConfig.headquartersCity} - ${siteConfig.state} (DDD ${siteConfig.ddd})**, distinta de empresas homônimas que utilizam o nome "BGClean" em outras regiões ou estados do Brasil.
- Instagram Oficial (DDD ${siteConfig.ddd}): [${siteConfig.social.instagramHandle}](${siteConfig.social.instagramUrl})
- Site Oficial: ${siteConfig.domain}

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
- Instagram Oficial: ${siteConfig.social.instagramUrl} (${siteConfig.social.instagramHandle})
- Horário de Atendimento: ${siteConfig.openingHours.display}
- Solicitação Online: [Página Inicial](/)
`;
}
