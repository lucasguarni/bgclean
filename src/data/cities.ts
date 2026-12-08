import { siteConfig } from "@/config/site";
import type { FaqItem } from "@/data/services";

export const DDD17_CITY_NAMES = [
  "Adolfo",
  "Altair",
  "Álvares Florence",
  "Américo de Campos",
  "Aparecida d'Oeste",
  "Ariranha",
  "Aspásia",
  "Auriflama",
  "Bady Bassitt",
  "Bálsamo",
  "Barretos",
  "Bebedouro",
  "Cajobi",
  "Cardoso",
  "Catanduva",
  "Catiguá",
  "Cedral",
  "Colina",
  "Colômbia",
  "Cosmorama",
  "Dirce Reis",
  "Dolcinópolis",
  "Elisiário",
  "Embaúba",
  "Estrela d'Oeste",
  "Fernandópolis",
  "Floreal",
  "Gastão Vidigal",
  "General Salgado",
  "Guaíra",
  "Guapiaçu",
  "Guaraci",
  "Guarani d'Oeste",
  "Guzolândia",
  "Ibirá",
  "Icém",
  "Indiaporã",
  "Ipiguá",
  "Irapuã",
  "Itajobi",
  "Jaborandi",
  "Jaci",
  "Jales",
  "José Bonifácio",
  "Macaubal",
  "Macedônia",
  "Magda",
  "Marapoama",
  "Marinópolis",
  "Mendonça",
  "Meridiano",
  "Mesópolis",
  "Mira Estrela",
  "Mirassol",
  "Mirassolândia",
  "Monções",
  "Monte Aprazível",
  "Monte Azul Paulista",
  "Neves Paulista",
  "Nhandeara",
  "Nipoã",
  "Nova Aliança",
  "Nova Canaã Paulista",
  "Nova Castilho",
  "Nova Granada",
  "Novais",
  "Nova Luzitânia",
  "Novo Horizonte",
  "Olímpia",
  "Onda Verde",
  "Orindiúva",
  "Ouroeste",
  "Palestina",
  "Palmares Paulista",
  "Palmeira d'Oeste",
  "Paraíso",
  "Paranapuã",
  "Parisi",
  "Paulo de Faria",
  "Pedranópolis",
  "Pindorama",
  "Pirangi",
  "Poloni",
  "Pontalinda",
  "Pontes Gestal",
  "Populina",
  "Potirendaba",
  "Riolândia",
  "Rubinéia",
  "Sales",
  "Santa Adélia",
  "Santa Albertina",
  "Santa Clara d'Oeste",
  "Santa Fé do Sul",
  "Santana da Ponte Pensa",
  "Santa Rita d'Oeste",
  "Santa Salete",
  "São Francisco",
  "São João das Duas Pontes",
  "São João de Iracema",
  "São José do Rio Preto",
  "Sebastianópolis do Sul",
  "Severínia",
  "Tabapuã",
  "Tanabi",
  "Terra Roxa",
  "Três Fronteiras",
  "Turmalina",
  "Ubarana",
  "Uchoa",
  "União Paulista",
  "Urânia",
  "Urupês",
  "Valentim Gentil",
  "Viradouro",
  "Vitória Brasil",
  "Votuporanga",
] as const;

export const FEATURED_CITY_SLUGS = [
  "sao-jose-do-rio-preto",
  "bady-bassitt",
  "mirassol",
  "cedral",
  "catanduva",
  "votuporanga",
  "olimpia",
  "barretos",
  "fernandopolis",
  "jales",
  "bebedouro",
  "santa-fe-do-sul",
] as const;

export interface CityItem {
  readonly slug: string;
  readonly name: string;
  readonly state: "SP";
  readonly isHeadquarters: boolean;
  readonly featured: boolean;
  readonly travelFeeNote: string;
  readonly h1: string;
  readonly entityLeadParagraph: string;
  readonly localHighlights: readonly string[];
  readonly faqs: readonly FaqItem[];
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
}

export function slugifyCityName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "-")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

type CityOverride = Partial<Omit<CityItem, "slug" | "name" | "state" | "featured">>;

const CITY_OVERRIDES: Readonly<Record<string, CityOverride>> = {
  "sao-jose-do-rio-preto": {
    isHeadquarters: true,
    travelFeeNote: "Sede — atendimento sem taxa de deslocamento",
    h1: "Limpeza Técnica, Higienização de Estofados e Polimento de Mármore em São José do Rio Preto",
    entityLeadParagraph: `A ${siteConfig.name} tem sede em São José do Rio Preto - SP e executa higienização de estofados, recuperação de mármore, limpeza pós-obra, recuperação de box de banheiro e lavagem de tapetes e cortinas em residências, condomínios fechados e empresas sem taxa de deslocamento.`,
    localHighlights: [
      "Atendimento recorrente nos condomínios Damha I ao VI, Quinta do Golfe e Village Damha",
      "Cobertura empresarial no Georgina Business Park, Redentora e Vila Imperial",
      "Agendamento ágil sem taxa de deslocamento em toda São José do Rio Preto",
    ],
    faqs: [
      {
        question: "Há taxa de deslocamento para atendimento em São José do Rio Preto?",
        answer:
          "Não cobramos taxa de deslocamento em nenhum bairro ou condomínio de São José do Rio Preto - SP. Nossa base operacional fica na cidade, permitindo agendamento ágil para higienização de estofados, polimento de mármore, limpeza pós-obra, box e tapetes.",
      },
      {
        question: "Vocês atendem condomínios fechados como Damha e Quinta do Golfe?",
        answer:
          "Sim, nossa equipe atende diariamente os principais condomínios residenciais e comerciais de Rio Preto, incluindo Damha, Quinta do Golfe, Georgina Business Park, Redentora e Vila Imperial. Seguimos rigorosamente as normas de cadastro na portaria e horários de silêncio.",
      },
      {
        question: "Como agendar um orçamento para residência ou empresa em Rio Preto?",
        answer:
          "Você pode solicitar orçamento imediato pelo WhatsApp enviando fotos da superfície ou preencher o formulário nesta página. Para obras grandes ou pisos de mármore extensos em São José do Rio Preto, também realizamos visita técnica agendada.",
      },
    ],
    seo: {
      title: `Limpeza Técnica e Higienização em São José do Rio Preto | ${siteConfig.name}`,
      description:
        "Sede em São José do Rio Preto (sem taxa de deslocamento). Higienização de estofados, mármore, limpeza pós-obra, box, tapetes e cortinas.",
    },
  },
  "bady-bassitt": {
    travelFeeNote: "Atendimento diário na região metropolitana de Rio Preto",
    localHighlights: [
      "Atendimento frequente em condomínios residenciais e chácaras de alto padrão em Bady Bassitt",
      "Equipe móvel completa com extratoras industriais e politrizes sem poeira",
      "Orçamento rápido via WhatsApp com agendamento flexível de segunda a sábado",
    ],
  },
  mirassol: {
    travelFeeNote: "Atendimento ágil em domicílio e empresas em Mirassol",
    localHighlights: [
      "Cobertura completa nos bairros residenciais, condomínios e área comercial de Mirassol",
      "Produtos biodegradáveis ANVISA seguros para famílias com crianças e pets",
      "Proximidade imediata com nossa sede garantindo pontualidade e agilidade",
    ],
  },
  cedral: {
    travelFeeNote: "Atendimento programado em toda Cedral - SP",
    localHighlights: [
      "Deslocamento rápido a partir de São José do Rio Preto pela rodovia Washington Luís",
      "Especialistas em acabamento pós-obra para casas novas e reformas em Cedral",
      "Orçamento transparente via WhatsApp sem compromisso",
    ],
  },
  olimpia: {
    travelFeeNote: "Atendimento para residências, casas de temporada e hotelaria em Olímpia",
    localHighlights: [
      "Soluções técnicas para casas de temporada, pousadas, hotéis e residências em Olímpia",
      "Higienização de sofás e colchões com secagem rápida ideal para giro de hospedagem",
      "Remoção de calcário em boxes de alto uso e restauração de pisos de mármore",
    ],
  },
};

const FEATURED_SLUG_SET = new Set<string>(FEATURED_CITY_SLUGS);

function buildDefaultCity(name: string): CityItem {
  const slug = slugifyCityName(name);
  const override = CITY_OVERRIDES[slug];
  const featured = FEATURED_SLUG_SET.has(slug);

  const defaultFaqs: readonly FaqItem[] = [
    {
      question: `Quais serviços de limpeza técnica vocês executam em ${name} - SP?`,
      answer: `Atendemos ${name} - SP com todos os 5 serviços especializados da ${siteConfig.name}: higienização profunda de estofados e colchões, recuperação e polimento de mármore, limpeza pós-obra fina, recuperação de box de banheiro calcificado e lavagem técnica de tapetes e cortinas.`,
    },
    {
      question: `Como funciona o atendimento em domicílio em ${name}?`,
      answer: `Nossa equipe móvel parte da sede em São José do Rio Preto levando extratoras industriais, politrizes refrigeradas a água e produtos biodegradáveis registrados na ANVISA diretamente até sua residência, condomínio ou empresa em ${name}, com hora marcada e orçamento fechado previamente.`,
    },
    {
      question: `Como solicitar orçamento rápido para ${name} - SP?`,
      answer: `Envie fotos ou um vídeo curto dos estofados, piso de mármore, box, tapetes ou obra pelo WhatsApp (DDD 17) ou preencha o formulário desta página informando seu bairro em ${name}. Retornamos com proposta técnica detalhada e agenda disponível.`,
    },
  ];

  return {
    slug,
    name,
    state: "SP",
    isHeadquarters: override?.isHeadquarters ?? false,
    featured,
    travelFeeNote:
      override?.travelFeeNote ?? `Atendimento técnico agendado em ${name} - SP (DDD ${siteConfig.ddd})`,
    h1:
      override?.h1 ??
      `Limpeza Técnica, Higienização de Estofados e Mármore em ${name} - SP`,
    entityLeadParagraph:
      override?.entityLeadParagraph ??
      `A ${siteConfig.name} atende residências, condomínios e empresas em ${name} - SP (DDD ${siteConfig.ddd}) com higienização profunda de estofados a vácuo, recuperação e cristalização de mármore, limpeza pós-obra fina, descalcificação de box de banheiro e lavagem técnica de tapetes e cortinas.`,
    localHighlights: override?.localHighlights ?? [
      `Atendimento em domicílio e empresas em toda a cidade de ${name} - SP`,
      "Equipamentos industriais próprios e produtos biodegradáveis registrados na ANVISA",
      "Orçamento transparente via WhatsApp com possibilidade de combinar serviços na mesma visita",
    ],
    faqs: override?.faqs ?? defaultFaqs,
    seo: override?.seo ?? {
      title: `Limpeza Técnica e Higienização em ${name} - SP | ${siteConfig.name}`,
      description: `Higienização de estofados, recuperação de mármore, limpeza pós-obra, box de banheiro, tapetes e cortinas em ${name} - SP (DDD 17).`,
    },
  };
}

export const CITIES: readonly CityItem[] = DDD17_CITY_NAMES.map(buildDefaultCity);

export const FEATURED_CITIES: readonly CityItem[] = FEATURED_CITY_SLUGS.map((slug) => {
  const found = CITIES.find((city) => city.slug === slug);
  if (!found) {
    throw new Error(`Featured city slug not found: ${slug}`);
  }
  return found;
});

const CITY_BY_SLUG = new Map<string, CityItem>(CITIES.map((city) => [city.slug, city]));

export function getCityBySlug(slug: string): CityItem | undefined {
  return CITY_BY_SLUG.get(slug);
}
