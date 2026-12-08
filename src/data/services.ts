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
    h1: "Higienização Profunda de Estofados, Poltronas e Colchões em São José do Rio Preto",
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
    ],
    seo: {
      title: `Higienização de Estofados em São José do Rio Preto | ${siteConfig.name}`,
      description:
        "Higienização profissional de sofás, colchões e poltronas em São José do Rio Preto e DDD 17. Extração a vácuo, produtos ANVISA e secagem rápida.",
    },
  },
  {
    slug: "recuperacao-de-marmore",
    name: "Recuperação de Mármore, Granito, Pisos e Pedras",
    shortName: "Mármore, Pisos e Pedras",
    stitchScreenId: "node_937811768864871243",
    icon: "sparkles",
    heroBadge: "Polimento e Limpeza de Pisos e Pedras • DDD 17",
    h1: "Recuperação, Limpeza e Polimento de Mármore, Granito, Pisos e Pedras em São José do Rio Preto",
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
    ],
    seo: {
      title: `Recuperação de Mármore, Granito, Pisos e Pedras em Rio Preto | ${siteConfig.name}`,
      description:
        "Recuperação, limpeza técnica, polimento e cristalização de mármore, granito, pisos e pedras em São José do Rio Preto e DDD 17. Processo sem poeira.",
    },
  },
  {
    slug: "limpeza-pos-obra",
    name: "Limpeza Pós-Obra",
    shortName: "Pós-Obra",
    stitchScreenId: "node_16372264040308571912",
    icon: "hard-hat",
    heroBadge: "Limpeza Fina Residencial e Comercial • DDD 17",
    h1: "Limpeza Pós-Obra Técnica para Residências e Empresas em São José do Rio Preto",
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
    ],
    seo: {
      title: `Limpeza Pós-Obra em São José do Rio Preto | ${siteConfig.name}`,
      description:
        "Limpeza pós-obra fina para residências e escritórios em São José do Rio Preto e DDD 17. Remoção de tinta, cimento e rejunte sem riscar acabamentos.",
    },
  },
  {
    slug: "limpeza-box-banheiro",
    name: "Limpeza e Recuperação de Box de Banheiro",
    shortName: "Box de Banheiro",
    stitchScreenId: "node_12725896517662095680",
    icon: "droplets",
    heroBadge: "Remoção de Calcário e Incrustações • DDD 17",
    h1: "Limpeza e Recuperação de Box de Banheiro em São José do Rio Preto",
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
    ],
    seo: {
      title: `Limpeza e Recuperação de Box de Banheiro em Rio Preto | ${siteConfig.name}`,
      description:
        "Remoção de calcário, gordura e manchas brancas em box de vidro temperado em São José do Rio Preto e DDD 17. Transparência cristalina sem trocar o box.",
    },
  },
  {
    slug: "limpeza-tapetes-cortinas",
    name: "Limpeza e Higienização de Tapetes e Cortinas",
    shortName: "Tapetes e Cortinas",
    stitchScreenId: "node_15221540406516276371",
    icon: "blinds",
    heroBadge: "Lavagem Técnica de Fibras Delicadas • DDD 17",
    h1: "Limpeza e Higienização de Tapetes e Cortinas em São José do Rio Preto",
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
    ],
    seo: {
      title: `Limpeza de Tapetes e Cortinas em São José do Rio Preto | ${siteConfig.name}`,
      description:
        "Lavagem e higienização técnica de tapetes e cortinas em São José do Rio Preto e DDD 17. Proteção contra encolhimento e eliminação de ácaros.",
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
