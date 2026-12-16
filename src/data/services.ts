import { siteConfig } from "@/config/site";

export const SERVICE_SLUGS = [
  "higienizacao-de-estofados",
  "recuperacao-de-marmore",
  "limpeza-pos-obra",
  "limpeza-box-banheiro",
  "limpeza-tapetes-cortinas",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface ProcessStep {
  readonly stepNumber: number;
  readonly title: string;
  readonly description: string;
}

export interface ImageAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface ServiceChecklistGroup {
  readonly title: string;
  readonly items: readonly string[];
}

export interface ServiceDetailedChecklist {
  readonly heading: string;
  readonly intro: string;
  readonly groups: readonly ServiceChecklistGroup[];
}

export interface ServiceComparisonRow {
  readonly criterion: string;
  readonly technical: string;
  readonly common: string;
}

export interface ServiceComparison {
  readonly heading: string;
  readonly intro: string;
  readonly technicalLabel: string;
  readonly commonLabel: string;
  readonly rows: readonly ServiceComparisonRow[];
}

export interface ServiceProfileItem {
  readonly title: string;
  readonly description: string;
}

export interface ServiceIdealProfiles {
  readonly heading: string;
  readonly items: readonly ServiceProfileItem[];
}

export interface ServiceItem {
  readonly slug: ServiceSlug;
  readonly name: string;
  readonly shortName: string;
  readonly stitchScreenId: string;
  readonly icon: "sofa" | "sparkles" | "hard-hat" | "droplets" | "blinds";
  readonly heroBadge: string;
  readonly h1: string;
  readonly shortDescription: string;
  readonly llmsDescription: string;
  readonly entityLeadParagraph: string;
  readonly processSteps: readonly ProcessStep[];
  readonly technicalHighlights: readonly string[];
  readonly detailedChecklist: ServiceDetailedChecklist;
  readonly comparison: ServiceComparison;
  readonly idealProfiles: ServiceIdealProfiles;
  readonly heroImage: ImageAsset;
  readonly beforeAfterId?: string;
  readonly faqs: readonly FaqItem[];
  readonly seo: {
    readonly title: string;
    readonly description: string;
  };
}

export const SERVICES: readonly ServiceItem[] = [
  {
    slug: "higienizacao-de-estofados",
    name: "Higienização de Estofados",
    shortName: "Estofados",
    stitchScreenId: "node_5297083375448026159",
    icon: "sofa",
    heroBadge: "Extração a Vácuo Industrial • DDD 17",
    h1: "Higienização Profunda de Estofados, Poltronas e Colchões em São José do Rio Preto (Rio Preto)",
    shortDescription:
      "Extração a vácuo com produtos biodegradáveis registrados na ANVISA para remover ácaros, fungos, manchas e odores em sofás, poltronas, colchões e cadeiras.",
    llmsDescription:
      "Extração a vácuo com produtos biodegradáveis para remoção de ácaros, fungos, odores e manchas em sofás, colchões e poltronas.",
    entityLeadParagraph: `A ${siteConfig.name} realiza higienização profunda de estofados em São José do Rio Preto, Bady Bassitt, Mirassol, Cedral, Catanduva, Votuporanga e Olímpia utilizando extratoras industriais de alta sucção e sanitizantes biodegradáveis registrados na ANVISA, removendo ácaros, bactérias, manchas orgânicas e odores sem encharcar a espuma.`,
    processSteps: [
      {
        stepNumber: 1,
        title: "Inspeção da Fibra e Teste de Solidez",
        description:
          "Identificação do tecido (linho, suede, veludo, couro ou jacquard) e mapeamento de manchas para selecionar o agente químico de pH controlado.",
      },
      {
        stepNumber: 2,
        title: "Aspiração Técnica de Partículas Secas",
        description:
          "Remoção de poeira profunda, pelos de pets e resíduos sólidos acumulados entre as costuras antes da aplicação líquida.",
      },
      {
        stepNumber: 3,
        title: "Flotação e Escovação de Cerdas Macias",
        description:
          "Pulverização controlada de higienizador biodegradável com ação bactericida e fungicida que desprende a sujidade sem agredir a trama.",
      },
      {
        stepNumber: 4,
        title: "Extração a Vácuo de Alta Performance",
        description:
          "Enxágue técnico simultâneo à sucção industrial, eliminando resíduos químicos e deixando o estofado apenas levemente úmido para secagem rápida.",
      },
    ],
    technicalHighlights: [
      "Produtos biodegradáveis registrados na ANVISA, seguros para crianças e pets",
      "Secagem média entre 4 e 8 horas em ambiente ventilado",
      "Remoção de ácaros, fungos, bactérias e odores de urina ou mofo",
      "Atendimento em domicílio em condomínios e empresas de toda a região DDD 17",
    ],
    detailedChecklist: {
      heading: "O que higienizamos em Rio Preto e região",
      intro:
        "Cada tecido recebe química de pH ajustado e extração controlada em domicílio em São José do Rio Preto (Rio Preto) e cidades do DDD 17.",
      groups: [
        {
          title: "Sofás e Estofados de Sala",
          items: [
            "Sofás retráteis, reclináveis, de canto e módulos em linho, suede, veludo ou bouclé",
            "Poltronas decorativas, puffs, chaises e almofadas fixas ou soltas",
            "Remoção de manchas orgânicas, gordura corporal e marcas de uso diário",
          ],
        },
        {
          title: "Colchões e Cabeceiras",
          items: [
            "Colchões de solteiro, casal, queen e king com foco em controle de ácaros e fungos",
            "Cabeceiras estofadas e bases box sem encharcar a estrutura de madeira",
            "Neutralização de odores de suor, umidade e incidentes com pets",
          ],
        },
        {
          title: "Cadeiras e Ambientes Corporativos",
          items: [
            "Cadeiras de jantar estofadas e bancos de área gourmet",
            "Cadeiras ergonômicas de escritórios, consultórios e salas de espera",
            "Atendimento agendado em horários flexíveis para empresas em Rio Preto",
          ],
        },
      ],
    },
    comparison: {
      heading: "Higienização Técnica BGClean vs. Limpeza Caseira de Sofá",
      intro:
        "Entenda por que a extração a vácuo profissional preserva a espuma e elimina alérgenos que receitas caseiras apenas empurram para o interior do estofado.",
      technicalLabel: "Higienização Técnica BGClean",
      commonLabel: "Limpeza Caseira / Misturinhas",
      rows: [
        {
          criterion: "Profundidade da limpeza",
          technical: "Extratora industrial puxa sujeira, ácaros e resíduos de dentro da espuma",
          common: "Limpa apenas a superfície e empurra líquidos para o fundo da espuma",
        },
        {
          criterion: "Risco de mofo e odor",
          technical: "Baixa umidade residual com secagem média de 4 a 8 horas",
          common: "Alto risco de encharcamento, mau cheiro e proliferação de fungos",
        },
        {
          criterion: "Química utilizada",
          technical: "Higienizadores biodegradáveis registrados na ANVISA com pH por fibra",
          common: "Vinagre, álcool ou detergentes que mancham e ressecam o tecido",
        },
        {
          criterion: "Proteção de tecidos nobres",
          technical: "Teste de solidez prévio para linho, veludo, suede e couro",
          common: "Risco de auréolas permanentes, desbotamento e esgarçamento",
        },
      ],
    },
    idealProfiles: {
      heading: "Para quem a higienização de estofados é mais indicada",
      items: [
        {
          title: "Famílias com Crianças e Pets",
          description:
            "Remoção segura de ácaros, pelos, urina e manchas alimentares com produtos hipoalergênicos sem cheiro forte.",
        },
        {
          title: "Pessoas com Rinite ou Alergias",
          description:
            "Redução drástica de fungos e poeira retida em colchões e sofás, melhorando a qualidade do sono e do ar.",
        },
        {
          title: "Clínicas, Hotéis e Escritórios",
          description:
            "Manutenção periódica de poltronas e cadeiras em São José do Rio Preto para manter recepções sempre apresentáveis.",
        },
      ],
    },
    heroImage: {
      src: "/images/higienizacao-sofa-linho-sao-jose-do-rio-preto.webp",
      alt: "Técnico executando higienização e extração a vácuo em sofá de linho em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    beforeAfterId: "estofado-sofa",
    faqs: [
      {
        question: "Quanto tempo leva para o sofá secar após a higienização profissional?",
        answer:
          "O sofá leva entre 4 e 8 horas para secar completamente em ambiente ventilado. Como utilizamos extratoras industriais de alta sucção, quase toda a umidade é removida durante o procedimento, evitando o encharcamento da espuma, proliferação de mofo e odores residuais após o atendimento em Rio Preto e região.",
      },
      {
        question: "Os produtos usados na higienização de estofados são seguros para pets e crianças?",
        answer:
          "Sim, todos os higienizadores utilizados pela nossa equipe são biodegradáveis, hipoalergênicos e registrados na ANVISA. Eles eliminam ácaros, fungos e bactérias sem deixar resíduos tóxicos nas fibras, garantindo total segurança para bebês, pessoas alérgicas e animais de estimação assim que o tecido seca.",
      },
      {
        question: "A higienização remove manchas de café, vinho e urina de animais?",
        answer:
          "Na grande maioria dos casos, manchas recentes e antigas de café, gordura, suor e urina de pets são removidas ou significativamente atenuadas com flotadores enzimáticos específicos. Antes de iniciar o serviço, avaliamos o tipo de tecido e o tempo da mancha para informar com transparência o resultado esperado.",
      },
      {
        question: "Qual a frequência recomendada para higienizar sofás e colchões em Rio Preto?",
        answer:
          "Em residências de São José do Rio Preto (Rio Preto) e região, recomendamos a higienização técnica a cada 6 a 12 meses. Em casas com animais de estimação, crianças pequenas ou moradores com alergias respiratórias, o intervalo ideal é semestral para manter o controle de ácaros e poeira.",
      },
      {
        question: "Vocês precisam retirar o sofá ou o atendimento é feito na minha casa?",
        answer:
          "Todo o procedimento é realizado no próprio local (em domicílio ou na empresa), sem necessidade de desmontar ou transportar o móvel. Protegemos o piso ao redor do estofado e levamos extratoras industriais e produtos prontos para execução limpa e rápida.",
      },
    ],
    seo: {
      title: `Higienização de Estofados em Rio Preto | ${siteConfig.name}`,
      description:
        "Higienização profissional de sofás, colchões e poltronas em São José do Rio Preto (Rio Preto) e DDD 17. Extração a vácuo, produtos ANVISA e secagem rápida.",
    },
  },
  {
    slug: "recuperacao-de-marmore",
    name: "Recuperação de Mármore, Granito, Pisos e Pedras",
    shortName: "Mármore, Pisos e Pedras",
    stitchScreenId: "node_937811768864871243",
    icon: "sparkles",
    heroBadge: "Polimento e Limpeza de Pisos e Pedras • DDD 17",
    h1: "Recuperação, Limpeza e Polimento de Mármore, Granito, Pisos e Pedras em São José do Rio Preto (Rio Preto)",
    shortDescription:
      "Recuperação, limpeza técnica, polimento diamantado e cristalização de mármore, granito, pisos e pedras naturais — removendo manchas ácidas, riscos e opacidade.",
    llmsDescription:
      "Recuperação, limpeza técnica, polimento diamantado, cristalização e remoção de manchas ácidas ou desgaste em pisos, pedras naturais, mármore e granito.",
    entityLeadParagraph: `A ${siteConfig.name} executa recuperação, limpeza técnica, polimento diamantado e cristalização de mármore, granito, pisos e pedras naturais em São José do Rio Preto e cidades do DDD 17 (Bady Bassitt, Mirassol, Cedral, Catanduva, Votuporanga e Olímpia), restaurando o brilho natural da superfície sem aplicação de ceras plásticas.`,
    processSteps: [
      {
        stepNumber: 1,
        title: "Diagnóstico da Pedra ou Piso e Proteção do Entorno",
        description:
          "Avaliação do revestimento (mármore Carrara, Travertino, Crema Marfil, Branco Paraná, granito, pisos e pedras naturais), com isolamento de rodapés, móveis e metais.",
      },
      {
        stepNumber: 2,
        title: "Limpeza Profunda e Desbaste com Abrasivos Diamantados",
        description:
          "Remoção de encardimento profundo, riscos superficiais, corrosão ácida e manchas opacas com politrizes industriais refrigeradas a água, sem levantar poeira.",
      },
      {
        stepNumber: 3,
        title: "Polimento Fino e Reabertura do Brilho Natural",
        description:
          "Sequência progressiva de grãos diamantados até alcançar reflexo vítreo uniforme em toda a superfície de mármore, granito ou pedra.",
      },
      {
        stepNumber: 4,
        title: "Cristalização e Impermeabilização Protetora",
        description:
          "Aplicação de selador hidro-oleofugante que reduz a porosidade do piso, mármore ou granito e aumenta a resistência contra novas manchas.",
      },
    ],
    technicalHighlights: [
      "Recuperação e limpeza técnica para mármore, granito, pisos e pedras naturais",
      "Polimento mecânico refrigerado a água: zero poeira no ambiente",
      "Brilho natural da pedra sem películas de cera ou resina amarelada",
      "Atendimento especializado em pisos, escadas, lavabos, pias e bancadas",
    ],
    detailedChecklist: {
      heading: "Superfícies e revestimentos recuperados em Rio Preto",
      intro:
        "Aplicamos desbaste, polimento diamantado, cristalização e limpeza técnica para pisos e pedras em São José do Rio Preto (Rio Preto) e toda a região DDD 17.",
      groups: [
        {
          title: "Mármores Nacionais e Importados",
          items: [
            "Mármore Carrara, Travertino, Crema Marfil, Branco Paraná, Nero Marquina e Pigues",
            "Remoção de manchas ácidas (limão, vinho, vinagre, café) e marcas opacas",
            "Restauração do reflexo vítreo natural em pisos, halls, escadas e lavabos",
          ],
        },
        {
          title: "Granitos, Pias e Bancadas",
          items: [
            "Polimento e reabertura de brilho em pias de cozinha, ilhas gourmet e banheiros",
            "Remoção de incrustações de gordura, calcário e desgaste em torno de cubas",
            "Impermeabilização hidro-oleofugante para reduzir absorção de manchas",
          ],
        },
        {
          title: "Pisos e Pedras Naturais",
          items: [
            "Limpeza técnica profunda em pedras rústicas, São Tomé, miracema, ardósia e granilite",
            "Remoção de encardimento antigo, limo e camadas de ceras encrostadas",
            "Tratamento adequado para áreas internas, varandas gourmet e bordas de piscina",
          ],
        },
      ],
    },
    comparison: {
      heading: "Polimento Diamantado BGClean vs. Cera ou Resina Comum",
      intro:
        "Veja por que a lapidação mecânica com discos diamantados entrega resultado definitivo sem amarelar ou descascar o revestimento.",
      technicalLabel: "Polimento Técnico BGClean",
      commonLabel: "Cera / Resina Acrílica Comum",
      rows: [
        {
          criterion: "Origem do brilho",
          technical: "Reabertura natural do brilho mineral da própria pedra por abrasão fina",
          common: "Película plástica superficial que mascara a opacidade temporariamente",
        },
        {
          criterion: "Durabilidade e aparência",
          technical: "Acabamento vítreo duradouro que não descasca nem amarela",
          common: "Risca facilmente, encarde nas áreas de passagem e amarela com o tempo",
        },
        {
          criterion: "Respiração da pedra",
          technical: "Selador hidro-oleofugante protege mantendo a permeabilidade ao vapor",
          common: "Veda os poros artificialmente e pode reter umidade causando manchas",
        },
        {
          criterion: "Poeira durante o serviço",
          technical: "Zero poeira: politrizes rotativas refrigeradas a água com isolamento total",
          common: "Remoções improvisadas a seco geram pó fino em toda a casa",
        },
      ],
    },
    idealProfiles: {
      heading: "Ambientes atendidos em São José do Rio Preto e DDD 17",
      items: [
        {
          title: "Residências e Condomínios",
          description:
            "Pisos de salas, escadas, bancadas gourmet e banheiros em condomínios de Rio Preto com proteção de rodapés e marcenaria.",
        },
        {
          title: "Imóveis Pós-Reforma ou Pré-Venda",
          description:
            "Valorização imediata de pisos e bancadas opacas ou riscadas antes da entrega das chaves ou mudança.",
        },
        {
          title: "Recepções, Clínicas e Edifícios",
          description:
            "Recuperação de halls de entrada, elevadores e áreas comuns de alto tráfego com agendamento fora do horário de pico.",
        },
      ],
    },
    heroImage: {
      src: "/images/recuperacao-polimento-marmore-sao-jose-do-rio-preto.webp",
      alt: "Polimento e recuperação técnica com politriz industrial em piso de mármore e pedras em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    beforeAfterId: "marmore-polimento",
    faqs: [
      {
        question: "O polimento e a limpeza de mármore, granito e pisos geram poeira na residência?",
        answer:
          "Não, o polimento e a limpeza técnica de mármore, granito, pisos e pedras são realizados com politrizes rotativas refrigeradas a água, o que elimina a suspensão de pó no ambiente. Além disso, protegemos rodapés, móveis planejados e portas com lonas plásticas durante toda a restauração.",
      },
      {
        question: "É possível remover manchas ácidas e opacidade de bancadas e pisos de mármore e granito?",
        answer:
          "Sim, manchas causadas por limão, vinagre, vinho ou produtos inadequados em mármore, granito e pedras naturais são removidas através da lapidação controlada com discos diamantados. O processo nivela a microcamada desgastada e devolve o brilho original, seguido de impermeabilização protetora.",
      },
      {
        question: "Vocês aplicam cera ou resina para dar brilho no mármore, granito ou pisos?",
        answer:
          "Não utilizamos ceras comuns nem resinas acrílicas, pois esses produtos amarelam, riscam com facilidade e impedem a pedra de respirar. Nosso brilho em mármore, granito e pisos de pedra é obtido por abrasão diamantada e cristalização mineral, entregando acabamento durável em Rio Preto e região.",
      },
      {
        question: "Quanto tempo leva para recuperar um piso de mármore ou uma bancada de granito?",
        answer:
          "Bancadas, pias e lavabos costumam ser finalizados no mesmo período (2 a 4 horas). Pisos de salas e áreas amplas levam de 1 a 2 dias conforme a metragem e o nível de desbaste necessário, sempre com o ambiente isolado e liberado para uso logo após a cura do selador.",
      },
      {
        question: "Como funciona o orçamento para limpeza de pisos, pedras, mármore e granito?",
        answer:
          "Você pode enviar fotos ou vídeo curto do piso ou bancada pelo WhatsApp informando a metragem aproximada e o bairro em São José do Rio Preto (Rio Preto) ou cidade do DDD 17. Para áreas maiores, agendamos avaliação técnica para garantir precisão no protocolo.",
      },
    ],
    seo: {
      title: `Recuperação de Mármore, Granito e Pisos em Rio Preto | ${siteConfig.name}`,
      description:
        "Recuperação, limpeza técnica, polimento e cristalização de mármore, granito, pisos e pedras em São José do Rio Preto (Rio Preto) e DDD 17. Processo sem poeira.",
    },
  },
  {
    slug: "limpeza-pos-obra",
    name: "Limpeza Pós-Obra",
    shortName: "Pós-Obra",
    stitchScreenId: "node_16372264040308571912",
    icon: "hard-hat",
    heroBadge: "Limpeza Fina Residencial e Comercial • DDD 17",
    h1: "Limpeza Pós-Obra Técnica em São José do Rio Preto (Rio Preto)",
    shortDescription:
      "Remoção segura de respingos de tinta, cimento, rejunte, silicone e poeira fina em imóveis recém-construídos ou reformados sem riscar acabamentos.",
    llmsDescription:
      "Remoção segura de respingos de tinta, cimento, rejunte e poeira fina em imóveis recém-construídos ou reformados sem riscar vidros, metais ou porcelanatos.",
    entityLeadParagraph: `A ${siteConfig.name} executa limpeza pós-obra fina em casas, apartamentos de alto padrão e salas comerciais em São José do Rio Preto e toda a região DDD 17, removendo resíduos de tinta, cimento, rejunte, silicone e pó de gesso com químicos específicos que preservam porcelanatos, esquadrias e vidros.`,
    processSteps: [
      {
        stepNumber: 1,
        title: "Vistoria Técnica de Acabamentos",
        description:
          "Mapeamento de superfícies sensíveis (porcelanato polido, pedras naturais, metais foscos, esquadrias pretas e marcenaria) antes da intervenção.",
      },
      {
        stepNumber: 2,
        title: "Aspiração Industrial de Poeira Fina",
        description:
          "Remoção de pó de gesso e cimento em trilhos de janelas, luminárias, armários e rodapés com aspiradores de alta filtragem.",
      },
      {
        stepNumber: 3,
        title: "Remoção Química Segura de Incrustações",
        description:
          "Dissolução controlada de respingos de tinta, massa corrida, rejunte acrílico/epóxi e etiquetas sem uso de lâminas abrasivas inadequadas.",
      },
      {
        stepNumber: 4,
        title: "Acabamento Fino e Inspeção de Entrega",
        description:
          "Limpeza de vidros, espelhos, banheiros, cozinhas e revisão detalhada de cada cômodo para entrega pronta para mudança.",
      },
    ],
    technicalHighlights: [
      "Proteção total para porcelanatos acetinados, polidos e metais pretos/dourados",
      "Equipe uniformizada com EPIs, aspiradores industriais e escadas profissionais",
      "Atendimento em condomínios fechados (Damha, Quinta do Golfe, Georgina)",
      "Entrega ágil alinhada ao cronograma de arquitetos, construtoras e mudança",
    ],
    detailedChecklist: {
      heading: "Checklist Completo da Limpeza Pós-Obra em Rio Preto",
      intro:
        "Nossa limpeza pós-obra fina em São José do Rio Preto (Rio Preto) e cidades do DDD 17 percorre cada superfície do imóvel recém-construído ou reformado, do teto ao rodapé, sem riscar acabamentos.",
      groups: [
        {
          title: "Pisos, Porcelanatos e Revestimentos",
          items: [
            "Remoção química controlada de respingos de tinta, massa corrida, cimento e gesso",
            "Limpeza segura de resíduos de rejunte acrílico, cimentício e epóxi sem ácido corrosivo",
            "Aspiração industrial de pó fino e higienização de porcelanato polido, acetinado, vinílico e rodapés",
          ],
        },
        {
          title: "Vidros, Esquadrias e Metais",
          items: [
            "Retirada de etiquetas, películas protetoras, cola e silicone de vidros e janelas",
            "Limpeza detalhada de trilhos de portas balcão e esquadrias pretas, brancas ou anodizadas",
            "Cuidado específico para metais sanitários pretos, dourados, escovados e cromados sem manchar",
          ],
        },
        {
          title: "Cozinhas, Banheiros e Marcenaria",
          items: [
            "Aspiração e limpeza interna e externa de armários planejados, gavetas e nichos",
            "Higienização de bancadas em mármore, granito, quartzo, cubas, louças e box de vidro",
            "Remoção de pó de obra em portas, batentes, interruptores, tomadas e luminárias",
          ],
        },
      ],
    },
    comparison: {
      heading: "Limpeza Pós-Obra Técnica BGClean vs. Faxina Comum / Diarista",
      intro:
        "Entenda por que contratar uma equipe especializada em limpeza pós-obra em São José do Rio Preto (Rio Preto) evita prejuízos irreversíveis em porcelanatos, vidros e esquadrias novas.",
      technicalLabel: "Limpeza Pós-Obra Técnica BGClean",
      commonLabel: "Faxina Comum / Diarista",
      rows: [
        {
          criterion: "Remoção de tinta, cimento e rejunte",
          technical: "Removedores técnicos específicos por superfície com fibras não abrasivas",
          common: "Uso de espátulas, palha de aço ou ácidos que riscam vidros e queimam pisos",
        },
        {
          criterion: "Equipamentos industriais",
          technical: "Aspiradores industriais de pó fino/água, lavadoras, extensores e escadas",
          common: "Vassoura, rodo e aspirador doméstico que espalham pó de gesso no ar",
        },
        {
          criterion: "Proteção de acabamentos nobres",
          technical: "Protocolo seguro para porcelanato polido, pedras naturais e metais pretos/dourados",
          common: "Alto risco de manchar metais foscos, opacificar porcelanato e arranhar esquadrias",
        },
        {
          criterion: "Prazo e tamanho da equipe",
          technical: "Equipe dimensionada pela metragem para entrega rápida no prazo da mudança",
          common: "Uma única pessoa leva vários dias e raramente alcança acabamento fino",
        },
        {
          criterion: "Insumos e segurança",
          technical: "Produtos registrados na ANVISA, EPIs e equipe uniformizada já inclusos",
          common: "Cliente precisa comprar produtos sem garantia de compatibilidade química",
        },
      ],
    },
    idealProfiles: {
      heading: "Imóveis e Condomínios Atendidos em São José do Rio Preto e DDD 17",
      items: [
        {
          title: "Casas em Condomínios Fechados",
          description:
            "Atendimento frequente nos condomínios Damha, Quinta do Golfe, Georgina, Village, Gaivota, Eco Village e demais residenciais de Rio Preto.",
        },
        {
          title: "Apartamentos Novos e Reformados",
          description:
            "Entrega limpa após instalação de gesso, pintura e marcenaria planejada, pronta para entrada imediata dos móveis e da família.",
        },
        {
          title: "Salas Comerciais, Clínicas e Lojas",
          description:
            "Parceria com arquitetos, engenheiros e construtoras para entrega impecável de consultórios, escritórios e pontos comerciais no DDD 17.",
        },
      ],
    },
    heroImage: {
      src: "/images/limpeza-pos-obra-sao-jose-do-rio-preto.webp",
      alt: "Apartamento recém-reformado com porcelanato e esquadrias impecáveis após limpeza pós-obra em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    faqs: [
      {
        question: "Qual o momento ideal para contratar a limpeza pós-obra?",
        answer:
          "O momento ideal é após a saída completa de pedreiros, pintores, gesseiros e instaladores de marcenaria, antes da entrada dos móveis soltos e da mudança. Executar o serviço nessa janela evita retrabalho com nova poeira de obra e permite higienizar armários, trilhos e pisos em detalhe.",
      },
      {
        question: "A limpeza pós-obra pode riscar porcelanato polido, vidros ou esquadrias pretas?",
        answer:
          "Não, nossa equipe utiliza removedores específicos para cada resíduo (tinta, cimento, rejunte e silicone) combinados com panos de microfibra de alta gramatura e fibras macias não abrasivas. Nunca utilizamos palha de aço ou ácidos agressivos que queimam metais e opacificam porcelanatos.",
      },
      {
        question: "Vocês levam todos os equipamentos e produtos para a limpeza pós-obra?",
        answer:
          "Sim, levamos toda a estrutura técnica necessária, incluindo aspiradores industriais de pó e água, lavadoras, extensores para vidros altos, escadas e químicos profissionais registrados na ANVISA. O cliente precisa apenas garantir acesso à água e energia elétrica no imóvel em Rio Preto ou região.",
      },
      {
        question: "Como é calculado o preço da limpeza pós-obra em São José do Rio Preto (Rio Preto)?",
        answer:
          "O orçamento da limpeza pós-obra é calculado de forma transparente considerando a metragem quadrada (m²), o número de banheiros e vidros, o tipo de revestimento (porcelanato, pedras, esquadrias) e o grau de resíduo da reforma. Basta enviar a metragem aproximada e fotos pelo WhatsApp para receber uma proposta rápida, ou agendar visita técnica sem compromisso.",
      },
      {
        question: "Quanto tempo leva para executar uma limpeza pós-obra completa?",
        answer:
          "Apartamentos e casas compactas costumam ser concluídos em 1 dia útil com equipe dimensionada. Residências amplas de alto padrão ou imóveis comerciais maiores podem levar de 1 a 2 dias úteis, sempre respeitando o horário permitido pelo condomínio em São José do Rio Preto e a data da sua mudança.",
      },
      {
        question: "Qual a diferença entre a limpeza pós-obra técnica e contratar uma diarista comum?",
        answer:
          "A faxina doméstica é indicada para manutenção de rotina, mas não conta com químicos removedores de rejunte/tinta nem aspiradores industriais para pó fino de gesso. Na pós-obra técnica, evitamos manchas definitivas em metais pretos/dourados, riscos em vidros e queimaduras químicas em porcelanatos que custam caro para reparar.",
      },
      {
        question: "Vocês fazem limpeza pós-obra em condomínios de Rio Preto e cidades vizinhas do DDD 17?",
        answer:
          "Sim. Nossa sede fica em São José do Rio Preto (atendendo todos os bairros e condomínios fechados como Damha, Quinta do Golfe, Georgina e Village sem taxa de deslocamento) e também realizamos limpeza pós-obra agendada em Bady Bassitt, Mirassol, Cedral, Catanduva, Votuporanga, Olímpia e demais cidades do DDD 17.",
      },
    ],
    seo: {
      title: `Limpeza Pós-Obra em Rio Preto (São José do Rio Preto) | ${siteConfig.name}`,
      description:
        "Limpeza pós-obra técnica em São José do Rio Preto (Rio Preto) e DDD 17. Remoção de tinta, cimento, rejunte e pó fino sem riscar porcelanatos. Orçamento no WhatsApp.",
    },
  },
  {
    slug: "limpeza-box-banheiro",
    name: "Limpeza e Recuperação de Box de Banheiro",
    shortName: "Box de Banheiro",
    stitchScreenId: "node_12725896517662095680",
    icon: "droplets",
    heroBadge: "Remoção de Calcário e Incrustações • DDD 17",
    h1: "Limpeza e Recuperação de Box de Banheiro em São José do Rio Preto (Rio Preto)",
    shortDescription:
      "Remoção técnica de manchas esbranquiçadas de calcário, gordura corporal e sabão incrustado, devolvendo a transparência original do vidro temperado.",
    llmsDescription:
      "Remoção de incrustações de calcário, gordura corporal e resíduos de sabão, restaurando a transparência original do vidro temperado.",
    entityLeadParagraph: `A ${siteConfig.name} realiza limpeza e recuperação de vidros de box de banheiro em São José do Rio Preto, Bady Bassitt, Mirassol, Cedral, Catanduva, Votuporanga e Olímpia, removendo camadas de calcário, sabão petrificado e gordura corporal para devolver a transparência cristalina ao vidro temperado.`,
    processSteps: [
      {
        stepNumber: 1,
        title: "Avaliação do Grau de Calcificação",
        description:
          "Verificação do nível de incrustação mineral no vidro temperado e isolamento dos perfis de alumínio, inox ou pintura eletrostática.",
      },
      {
        stepNumber: 2,
        title: "Desincrustação Química Controlada",
        description:
          "Aplicação de agente desmineralizante específico para dissolver sais de cálcio, magnésio e resíduos de sabonete sem manchar metais.",
      },
      {
        stepNumber: 3,
        title: "Polimento Técnico do Vidro",
        description:
          "Ação mecânica suave para eliminar névoa esbranquiçada e marcas de gotículas acumuladas há meses ou anos.",
      },
      {
        stepNumber: 4,
        title: "Enxágue, Higienização de Trilhos e Proteção",
        description:
          "Limpeza das borrachas de vedação, roldanas e aplicação opcional de repelente hidrofóbico que facilita a manutenção semanal.",
      },
    ],
    technicalHighlights: [
      "Recupera vidros que pareciam permanentemente manchados pelo calcário",
      "Preserva perfis pretos, cromados, dourados e revestimentos do banheiro",
      "Inclui higienização detalhada de trilhos, borrachas e cantos",
      "Execução rápida em domicílio sem necessidade de desmontar o box",
    ],
    detailedChecklist: {
      heading: "O que realizamos na recuperação de box em Rio Preto",
      intro:
        "Devolvemos a transparência cristalina ao vidro temperado em São José do Rio Preto (Rio Preto) e DDD 17 sem necessidade de trocar o box ou desmontar a estrutura.",
      groups: [
        {
          title: "Desincrustação do Vidro Temperado",
          items: [
            "Remoção de manchas esbranquiçadas de calcário, magnésio e água dura",
            "Eliminação de camadas antigas de sabão petrificado e gordura corporal",
            "Polimento suave que devolve brilho e nitidez ao vidro incolor, fumê ou verde",
          ],
        },
        {
          title: "Trilhos, Borrachas e Ferragens",
          items: [
            "Higienização minuciosa de trilhos inferiores, roldanas e borrachas de vedação",
            "Remoção de mofo escuro acumulado em cantos e encontros com silicone",
            "Proteção de perfis em alumínio preto, dourado, inox ou cromado",
          ],
        },
        {
          title: "Acabamento e Proteção Hidrofóbica",
          items: [
            "Enxágue técnico controlado sem respingar ácidos em pisos ou pedras naturais",
            "Aplicação opcional de proteção repelente que reduz novas marcas de gotículas",
            "Orientações práticas para conservar o vidro cristalino na rotina semanal",
          ],
        },
      ],
    },
    comparison: {
      heading: "Recuperação Técnica de Box vs. Troca do Vidro ou Produtos Comuns",
      intro:
        "Compare o custo-benefício de recuperar o vidro temperado profissionalmente em vez de substituir o box inteiro ou arriscar manchas químicas.",
      technicalLabel: "Recuperação Técnica BGClean",
      commonLabel: "Limpeza Doméstica / Troca do Box",
      rows: [
        {
          criterion: "Remoção de calcário antigo",
          technical: "Desmineralizante técnico e polimento específico dissolvem a crosta mineral",
          common: "Detergentes comuns não removem calcificação e esponjas abrasivas riscam o vidro",
        },
        {
          criterion: "Investimento",
          technical: "Fração do valor de um box novo, com resultado visual de vidro recém-instalado",
          common: "Trocar o vidro temperado envolve custo elevado, obra e sujeira",
        },
        {
          criterion: "Segurança para metais e pisos",
          technical: "Aplicação isolada protegendo alumínio preto, metais sanitários e porcelanato",
          common: "Ácidos caseiros ou limpa-pedras mancham perfis e queimam pedras do banheiro",
        },
        {
          criterion: "Tempo de execução",
          technical: "Concluído em 45 a 90 minutos no local, com liberação imediata do banheiro",
          common: "Troca exige medição, fabricação e dias de espera",
        },
      ],
    },
    idealProfiles: {
      heading: "Quando contratar a recuperação de box em São José do Rio Preto",
      items: [
        {
          title: "Vidros Opacos ou Esbranquiçados",
          description:
            "Ideal quando o box perdeu a transparência mesmo após lavagens frequentes com produtos de supermercado.",
        },
        {
          title: "Imóveis para Locação ou Entrega de Chaves",
          description:
            "Renova instantaneamente o visual dos banheiros para vistoria de saída ou valorização do imóvel em Rio Preto.",
        },
        {
          title: "Banheiros com Metais e Perfis Nobres",
          description:
            "Execução segura para boxes com pintura eletrostática preta, dourada ou revestimentos em mármore.",
        },
      ],
    },
    heroImage: {
      src: "/images/limpeza-box-banheiro-sao-jose-do-rio-preto.webp",
      alt: "Box de banheiro em vidro temperado cristalino após remoção de calcário em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    beforeAfterId: "box-banheiro",
    faqs: [
      {
        question: "A recuperação de box remove manchas brancas antigas que não saem com limpeza comum?",
        answer:
          "Sim, essas manchas esbranquiçadas são depósitos minerais de calcário e resíduos de sabão que não respondem a detergentes domésticos. Utilizamos desincrustantes técnicos e polimento específico para vidro temperado que dissolvem a camada mineral e devolvem a transparência original sem trocar o vidro.",
      },
      {
        question: "O produto usado na limpeza do box pode manchar alumínio preto, metais ou porcelanato?",
        answer:
          "Não, protegemos e controlamos a aplicação exclusivamente sobre o vidro, respeitando a compatibilidade química de perfis pretos, cromados, dourados e revestimentos do banheiro. Nossa técnica evita qualquer escorrimento ácido sobre pedras naturais, rejuntes ou metais sanitários.",
      },
      {
        question: "Quanto tempo dura o atendimento para recuperar um box de banheiro?",
        answer:
          "A recuperação completa de um box de banheiro leva em média de 45 a 90 minutos, dependendo do tamanho do vidro e do nível de calcificação acumulada. O banheiro pode ser utilizado normalmente logo após a finalização do serviço em São José do Rio Preto e cidades vizinhas.",
      },
      {
        question: "A proteção hidrofóbica ajuda a evitar que o box volte a manchar rapidamente?",
        answer:
          "Sim. A proteção hidrofóbica cria uma barreira invisível sobre o vidro que faz a água escorrer com mais facilidade, reduzindo o acúmulo de calcário e sabonete e tornando a limpeza semanal muito mais simples.",
      },
      {
        question: "Vocês atendem mais de um banheiro no mesmo agendamento em Rio Preto?",
        answer:
          "Sim, podemos recuperar todos os boxes da residência ou apartamento em uma única visita em São José do Rio Preto (Rio Preto) e cidades do DDD 17, com condição especial no orçamento para múltiplos banheiros.",
      },
    ],
    seo: {
      title: `Limpeza e Recuperação de Box de Banheiro em Rio Preto | ${siteConfig.name}`,
      description:
        "Remoção de calcário, gordura e manchas brancas em box de vidro temperado em São José do Rio Preto (Rio Preto) e DDD 17. Transparência cristalina sem trocar o box.",
    },
  },
  {
    slug: "limpeza-tapetes-cortinas",
    name: "Limpeza e Higienização de Tapetes e Cortinas",
    shortName: "Tapetes e Cortinas",
    stitchScreenId: "node_15221540406516276371",
    icon: "blinds",
    heroBadge: "Lavagem Técnica de Fibras Delicadas • DDD 17",
    h1: "Limpeza e Higienização de Tapetes e Cortinas em São José do Rio Preto (Rio Preto)",
    shortDescription:
      "Lavagem técnica especializada para tapetes e cortinas de fibras naturais e sintéticas, eliminando ácaros, poeira e odores sem encolhimento.",
    llmsDescription:
      "Lavagem especializada para fibras naturais e sintéticas, eliminando ácaros e bactérias sem encolhimento ou danos ao tecido.",
    entityLeadParagraph: `A ${siteConfig.name} realiza limpeza e higienização técnica de tapetes e cortinas em São José do Rio Preto e toda a região DDD 17 (Bady Bassitt, Mirassol, Cedral, Catanduva, Votuporanga e Olímpia), tratando fibras naturais, linho, seda, algodão, shaggy e persianas sem causar encolhimento ou desbotamento.`,
    processSteps: [
      {
        stepNumber: 1,
        title: "Classificação da Fibra e Estrutura",
        description:
          "Análise de composição (linho, algodão, poliéster, lã, sisal ou blackout) para definir a temperatura, pH e método seguro.",
      },
      {
        stepNumber: 2,
        title: "Desempoeiramento Profundo",
        description:
          "Extração mecânica de poeira fina, pólen e partículas abrasivas retidas na base do tapete e nas pregas da cortina.",
      },
      {
        stepNumber: 3,
        title: "Higienização Sanitizante de Baixa Umidade",
        description:
          "Aplicação de detergentes neutros e bactericidas registrados na ANVISA que removem ácaros, fuligem urbana e manchas sem encolher o tecido.",
      },
      {
        stepNumber: 4,
        title: "Extração, Alinhamento das Fibras e Secagem Controlada",
        description:
          "Remoção do excesso de umidade, escovação de alinhamento do pelo e controle de secagem para devolver maciez e caimento original.",
      },
    ],
    technicalHighlights: [
      "Sem risco de encolhimento em cortinas de linho, gaze de linho e algodão",
      "Eliminação profunda de ácaros e alérgenos respiratórios",
      "Preservação das cores vivas e da trama original de tapetes nacionais e importados",
      "Atendimento agendado em residências, clínicas e escritórios no DDD 17",
    ],
    detailedChecklist: {
      heading: "Tipos de tapetes e cortinas higienizados em Rio Preto",
      intro:
        "Protocolo sob medida para cada fibra natural ou sintética em São José do Rio Preto (Rio Preto) e região DDD 17, eliminando ácaros, poeira e odores sem deformar o tecido.",
      groups: [
        {
          title: "Tapetes Residenciais e Decorativos",
          items: [
            "Tapetes de pelo alto (shaggy), pelo baixo, fibras sintéticas, algodão e poliéster",
            "Tapetes de lã, sisal e modelos importados com controle rigoroso de pH e umidade",
            "Remoção de poeira incrustada na base, pelos de pets e manchas localizadas",
          ],
        },
        {
          title: "Cortinas de Tecido e Blackout",
          items: [
            "Cortinas de linho, gaze de linho, voil, algodão e tecidos de pé-direito duplo",
            "Cortinas com forro blackout sem ressecar ou danificar a camada térmica",
            "Higienização que preserva a barra, as pregas e o caimento original",
          ],
        },
        {
          title: "Controle de Alérgenos e Odores",
          items: [
            "Aspiração profunda para remover pólen, fuligem urbana e ácaros respiratórios",
            "Sanitização com produtos biodegradáveis registrados na ANVISA",
            "Neutralização de cheiro de mofo, cigarro, gordura de cozinha e urina de animais",
          ],
        },
      ],
    },
    comparison: {
      heading: "Lavagem Técnica BGClean vs. Lavagem Comum em Máquina ou Quintal",
      intro:
        "Veja como o controle de pH, temperatura e umidade protege o investimento feito em cortinas sob medida e tapetes decorativos.",
      technicalLabel: "Lavagem Técnica BGClean",
      commonLabel: "Lavagem Comum / Improvisada",
      rows: [
        {
          criterion: "Risco de encolhimento",
          technical: "Zero encolhimento: controle de pH, umidade e temperatura para fibras naturais",
          common: "Água em excesso e centrifugação encolhem linho e entortam a barra da cortina",
        },
        {
          criterion: "Preservação da base do tapete",
          technical: "Extração controlada mantém a cola estrutural e evita ondulações",
          common: "Encharcamento solta o látex da base e gera odor de mofo ao secar",
        },
        {
          criterion: "Eliminação de ácaros",
          technical: "Desempoeiramento profundo + sanitizante bactericida registrado na ANVISA",
          common: "Remove apenas poeira superficial sem ação sanitizante efetiva",
        },
        {
          criterion: "Cores e maciez",
          technical: "Alinhamento das fibras mantém toque macio e cores vivas",
          common: "Sabão em pó alcalino endurece o pelo e desbota o tecido",
        },
      ],
    },
    idealProfiles: {
      heading: "Onde atuamos em São José do Rio Preto e região",
      items: [
        {
          title: "Salas e Quartos Residenciais",
          description:
            "Manutenção periódica de tapetes e cortinas de alto padrão em casas e apartamentos de Rio Preto.",
        },
        {
          title: "Pós-Reforma e Mudança",
          description:
            "Remoção de pó fino de obra acumulado em cortinas e tapetes após pintura ou instalação de gesso.",
        },
        {
          title: "Clínicas, Consultórios e Escritórios",
          description:
            "Ambientes corporativos mais saudáveis e livres de odores ou poeira acumulada no DDD 17.",
        },
      ],
    },
    heroImage: {
      src: "/images/limpeza-tapetes-cortinas-sao-jose-do-rio-preto.webp",
      alt: "Sala iluminada com tapete higienizado e cortinas de linho impecáveis em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    faqs: [
      {
        question: "A lavagem técnica pode encolher cortinas de linho ou gaze de linho?",
        answer:
          "Não, adotamos controle rigoroso de umidade, produtos de pH neutro e temperatura ambiente adequados para fibras naturais como linho e algodão. Esse protocolo evita o estresse térmico e o excesso de água, principais causas de encolhimento, mantendo o caimento e a barra originais da cortina.",
      },
      {
        question: "Com que frequência devo higienizar tapetes e cortinas em casa?",
        answer:
          "Recomendamos a higienização técnica de tapetes e cortinas a cada 6 a 12 meses, ou a cada 6 meses em casas com animais de estimação, crianças pequenas ou moradores com rinite e asma. A manutenção periódica remove ácaros, fuligem e poeira fina que a aspiração doméstica não alcança.",
      },
      {
        question: "Vocês higienizam tapetes de pelo alto, sisal e cortinas blackout?",
        answer:
          "Sim, atendemos tapetes de pelo alto (shaggy), pelo baixo, fibras sintéticas, lã, sisal e cortinas de tecido leve ou com forro blackout. Cada material recebe um protocolo dedicado para preservar a cola estrutural, o revestimento térmico do blackout e a maciez das fibras.",
      },
      {
        question: "A higienização de tapetes remove cheiro de urina de cachorro ou gato?",
        answer:
          "Sim. Aplicamos neutralizadores enzimáticos específicos que quebram as moléculas causadoras do odor na base da fibra, além da extração a vácuo. O resultado é muito superior à limpeza doméstica, que costuma apenas mascarar o cheiro temporariamente.",
      },
      {
        question: "Como solicitar orçamento para higienização de tapetes e cortinas em Rio Preto?",
        answer:
          "Envie pelo WhatsApp a foto e as medidas aproximadas do tapete ou da cortina junto com seu bairro em São José do Rio Preto (Rio Preto) ou cidade do DDD 17. Nossa equipe retorna rapidamente com o orçamento transparente e agenda o melhor horário.",
      },
    ],
    seo: {
      title: `Limpeza de Tapetes e Cortinas em Rio Preto | ${siteConfig.name}`,
      description:
        "Lavagem e higienização técnica de tapetes e cortinas em São José do Rio Preto (Rio Preto) e DDD 17. Proteção contra encolhimento e eliminação de ácaros.",
    },
  },
];

export const HOME_FAQS: readonly FaqItem[] = [
  {
    question: "Quais cidades do DDD 17 vocês atendem?",
    answer: `Atendemos com sede em São José do Rio Preto (sem taxa de deslocamento) e realizamos atendimento agendado em Bady Bassitt, Mirassol, Cedral, Catanduva, Votuporanga e Olímpia. Nossa equipe móvel leva todos os equipamentos industriais e produtos registrados na ANVISA diretamente até sua residência ou empresa.`,
  },
  {
    question: "Quanto tempo leva para secar um sofá após a higienização?",
    answer:
      "A secagem média de sofás, poltronas e colchões varia entre 4 e 8 horas em ambiente ventilado. Utilizamos extratoras industriais de alta potência que removem quase toda a umidade durante o enxágue técnico, evitando mofo, manchas de secagem e odores desagradáveis.",
  },
  {
    question: "Os produtos de limpeza técnica são seguros para crianças e animais de estimação?",
    answer:
      "Sim, trabalhamos exclusivamente com produtos biodegradáveis, hipoalergênicos e registrados na ANVISA. Eles atuam na eliminação de ácaros, fungos, bactérias e sujidades pesadas sem deixar resíduos tóxicos nas superfícies, oferecendo segurança completa para bebês, pessoas alérgicas e pets.",
  },
  {
    question: "O polimento de mármore faz sujeira ou levanta poeira na casa?",
    answer:
      "Não, nosso polimento e cristalização de mármore é feito com politrizes industriais refrigeradas a água, o que impede a formação de poeira no ambiente. Também isolamos rodapés, móveis e portas antes de iniciar o procedimento para manter todo o imóvel protegido.",
  },
  {
    question: "Como funciona o orçamento rápido pelo WhatsApp?",
    answer:
      "Basta enviar fotos ou um vídeo curto do estofado, piso de mármore, box, tapete ou imóvel pós-obra pelo WhatsApp informando sua cidade ou bairro. Nossa equipe técnica analisa o material e responde rapidamente com um orçamento transparente, sem taxas ocultas, ou agenda visita técnica quando necessário.",
  },
  {
    question: "Qual é o Instagram oficial da BGClean em São José do Rio Preto e região DDD 17?",
    answer: `O perfil oficial no Instagram da ${siteConfig.legalName} que atende São José do Rio Preto e todas as cidades da região DDD ${siteConfig.ddd} é ${siteConfig.social.instagramHandle} (${siteConfig.social.instagramUrl}). Como existem outras empresas com nome semelhante em diferentes regiões do Brasil, verifique sempre o handle oficial e o DDD ${siteConfig.ddd}.`,
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
