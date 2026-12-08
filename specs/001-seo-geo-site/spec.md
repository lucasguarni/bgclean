# Feature Specification: Plataforma Web BGClean (SEO Local DDD 17, GEO & Conversão)

**Feature Branch**: `001-seo-geo-site`

**Created**: 2026-12-08

**Status**: Draft (Ready for Review)

**Input**: Aplicação web Next.js Server-Side para a BGClean (limpeza técnica, higienização e restauração de superfícies em São José do Rio Preto - SP e região DDD 17), baseada nos documentos em `docs/` e no layout/Design System do projeto Stitch `projects/8308930148891573321`.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Landing Page Principal de Alta Conversão e SEO Local (Priority: P1) 🎯 MVP

Como um potencial cliente (residencial ou comercial) em São José do Rio Preto e região buscando limpeza técnica, quero acessar a página inicial (`/`) carregada instantaneamente, entender claramente os 5 serviços especializados, ver provas reais de Antes/Depois e depoimentos locais, tirar dúvidas técnicas no FAQ e solicitar um orçamento rápido pelo WhatsApp.

**Why this priority**: É a principal porta de entrada orgânica (SEO Local para São José do Rio Preto) e o núcleo de conversão (CRO) da empresa.

**Independent Test**: Acessar `/` em desktop e mobile, validar HTML SSR completo (com JS desabilitado o conteúdo textual, FAQ e links permanecem visíveis), testar o slider Antes/Depois, expandir perguntas do FAQ e acionar qualquer botão de WhatsApp verificando a mensagem pré-preenchida.

**Acceptance Scenarios**:

1. **Given** um visitante acessa `/` em mobile ou desktop, **When** a página é renderizada pelo servidor, **Then** exibe exatamente um `<h1>` contendo os serviços principais e "São José do Rio Preto", acompanhado de todas as 9 seções obrigatórias (Sticky Header, Hero, Grid de 5 Serviços, Antes e Depois interativo, Diferenciais, Depoimentos localizados, FAQ técnico, Formulário de Orçamento Rápido e Footer) seguindo fielmente o Design System e layout da tela `CleanPro Especializada — Landing Page` do Stitch, com o nome da marca carregado de `src/config/site.ts`.
2. **Given** um visitante interage com o comparativo "Antes e Depois", **When** arrasta o controle deslizante ou usa as setas do teclado, **Then** a revelação comparativa para polimento de mármore, higienização de estofado e restauração de box funciona sem layout shift (`CLS = 0`).
3. **Given** um visitante em dispositivo móvel rola a página, **When** sai da dobra inicial, **Then** permanece visível um botão flutuante fixo de WhatsApp no rodapé, além do menu hambúrguer acessível no Sticky Header.

---

### User Story 2 - Páginas Dedicadas dos 5 Serviços Especializados (Priority: P1)

Como um cliente pesquisando por um serviço específico no Google ou via LLM (ex.: "recuperação de mármore em Rio Preto" ou "limpeza pós-obra Rio Preto"), quero aterrissar diretamente na página dedicada daquele serviço (`/servicos/[slug]`), com explicação técnica do processo, benefícios, FAQ específico e CTA de WhatsApp já preenchido com o nome do serviço.

**Why this priority**: Evita canibalização de palavras-chave na Home e captura buscas de fundo de funil (alta intenção de compra) para cada um dos 5 serviços core.

**Independent Test**: Navegar para cada uma das 5 rotas (`/servicos/higienizacao-de-estofados`, `/servicos/recuperacao-de-marmore`, `/servicos/limpeza-pos-obra`, `/servicos/limpeza-box-banheiro`, `/servicos/limpeza-tapetes-cortinas`) e validar: HTTP 200 estático (SSG), fidelidade visual à respectiva tela de detalhe do Stitch, `<h1>` único, BreadcrumbList JSON-LD, FAQPage JSON-LD e mensagem de WhatsApp contextualizada com o serviço.

**Acceptance Scenarios**:

1. **Given** um visitante acessa `/servicos/recuperacao-de-marmore`, **When** a página carrega, **Then** exibe o layout fiel à tela `CleanPro — Recuperação de Mármore (Detalhes)` do Stitch com processo técnico, comparativo visual, diferenciais, FAQ específico (respostas de 40–60 palavras) e links internos para os demais serviços e cidades atendidas.
2. **Given** o visitante clica em qualquer CTA de WhatsApp dentro de `/servicos/limpeza-pos-obra`, **When** o link é aberto, **Then** a mensagem pré-preenchida identifica explicitamente o serviço `"Limpeza Pós-Obra"` e a região de atendimento.
3. **Given** uma URL inexistente `/servicos/servico-invalido`, **When** acessada, **Then** o servidor retorna status HTTP `404` com página customizada oferecendo retorno aos serviços válidos.

---

### User Story 3 - Silos Locais de Atendimento para as 7 Cidades do DDD 17 (Priority: P2)

Como um morador ou gestor comercial em Bady Bassitt, Mirassol, Cedral, Catanduva, Votuporanga, Olímpia ou São José do Rio Preto, quero encontrar uma página dedicada à minha cidade (`/atendimento/[cidade]`) confirmando o atendimento local, os 5 serviços disponíveis, informações de deslocamento e um botão de WhatsApp já identificando minha cidade.

**Why this priority**: Expande a cobertura de SEO Local e GEO para toda a região do DDD 17 sem diluir a relevância da Home.

**Independent Test**: Acessar todas as 7 rotas em `/atendimento/[cidade]` (`sao-jose-do-rio-preto`, `bady-bassitt`, `mirassol`, `cedral`, `catanduva`, `votuporanga`, `olimpia`), verificando conteúdo regionalizado único, links internos para os 5 serviços, BreadcrumbList JSON-LD e CTA de WhatsApp contendo o nome da cidade.

**Acceptance Scenarios**:

1. **Given** um visitante acessa `/atendimento/bady-bassitt`, **When** a página é renderizada via SSG, **Then** o `<h1>`, `title`, `description`, primeiro parágrafo (entidade `Empresa -> Serviços -> Bady Bassitt`) e o CTA do WhatsApp referenciam explicitamente **Bady Bassitt - SP**.
2. **Given** um visitante acessa `/atendimento/sao-jose-do-rio-preto`, **When** lê a página, **Then** visualiza menção à sede sem taxa de deslocamento e prova social em bairros/condomínios de referência (Damha, Quinta do Golfe, Georgina Business Park, Redentora, Vila Imperial).

---

### User Story 4 - Infraestrutura de SEO Técnico, GEO para LLMs e Dados Estruturados (Priority: P1)

Como um motor de busca (Googlebot) ou agente/crawler de IA (GPTBot, OAI-SearchBot, PerplexityBot, Google-Extended), quero ler HTML semântico completo, JSON-LD padronizado, `sitemap.xml`, `robots.txt` permissivo e `/llms.txt` em Markdown limpo para indexar corretamente a empresa, seus 5 serviços e suas 7 cidades de atendimento.

**Why this priority**: Otimização de SEO e GEO é o objetivo central do projeto definido pelo usuário e pela Constitution.

**Independent Test**: Fazer requisições GET para `/robots.txt`, `/sitemap.xml`, `/llms.txt` e inspecionar os blocos `<script type="application/ld+json">` no HTML bruto retornado por `/`, `/servicos/*` e `/atendimento/*`.

**Acceptance Scenarios**:

1. **Given** um crawler solicita `/robots.txt`, **When** recebe a resposta, **Then** retorna diretivas `Allow: /` explícitas para `*`, `GPTBot`, `OAI-SearchBot`, `PerplexityBot` e `Google-Extended`, além da referência `Sitemap: <dominio>/sitemap.xml`.
2. **Given** um crawler solicita `/sitemap.xml`, **When** recebe o XML, **Then** lista a Home (`priority: 1.0`), as 5 páginas de serviços (`priority: 0.9`) e as 7 páginas de cidades (`priority: 0.8`) com URLs canônicas baseadas em `src/config/site.ts`.
3. **Given** um agente de IA solicita `/llms.txt`, **When** recebe a resposta, **Then** obtém o índice em Markdown limpo contendo nome da empresa, os 5 serviços com links e descrições técnicas, as 7 cidades da região 17, diferenciais técnicos e contato.
4. **Given** qualquer página pública é inspecionada no HTML SSR, **When** os blocos `application/ld+json` são validados, **Then** incluem `@type: "HomeAndConstructionBusiness"` (com `areaServed` das 7 cidades e `hasOfferCatalog` dos 5 serviços), `@type: "FAQPage"` sincronizado 1:1 com o FAQ visível e `@type: "BreadcrumbList"` em todas as subpáginas.

---

### User Story 5 - Formulário de Orçamento Rápido Server-Side (CRO) (Priority: P2)

Como um visitante pronto para pedir orçamento, quero preencher meu nome, WhatsApp com máscara `(17) 99999-9999`, serviço desejado e cidade/bairro, ter meus dados validados com segurança e ser direcionado ao WhatsApp com a solicitação já formatada (com envio opcional a webhook para registro interno).

**Why this priority**: Maximiza a taxa de conversão para usuários que preferem informar os detalhes antes de iniciar a conversa no WhatsApp e prepara a integração com CRM/n8n via webhook sem exigir banco de dados no MVP.

**Independent Test**: Submeter o formulário com dados inválidos (verificando mensagens de erro acessíveis em pt-BR) e com dados válidos (verificando resposta da Server Action, disparo condicional de `LEAD_WEBHOOK_URL` quando configurado e geração da URL `https://wa.me/...` formatada).

**Acceptance Scenarios**:

1. **Given** um visitante preenche o formulário com nome válido, WhatsApp `(17) 99999-9999`, serviço e cidade/bairro, **When** clica em `"Receber Orçamento Agora"`, **Then** a Server Action valida os campos com Zod, dispara POST assíncrono para `LEAD_WEBHOOK_URL` (se configurado, sem bloquear a conversão caso o webhook falhe) e retorna a URL formatada do WhatsApp abrindo a conversa pronta.
2. **Given** um visitante informa um telefone incompleto ou deixa campos obrigatórios vazios, **When** tenta enviar, **Then** recebe feedback de validação claro e acessível junto aos campos com erro (`#BA1A1A`) sem perder os dados já digitados.

---

### Edge Cases

- **Webhook externo indisponível ou lento:** Se `LEAD_WEBHOOK_URL` estiver definido mas sofrer timeout (> 3s) ou retornar erro 5xx, a Server Action deve registrar o erro no log do servidor e ainda assim retornar sucesso com a URL do WhatsApp para nunca perder um lead.
- **Navegação sem JavaScript / Crawlers:** O conteúdo das respostas do FAQ deve existir no HTML renderizado pelo servidor (ex.: `<details>/<summary>` ou acordeão acessível renderizado no SSR) para que Googlebot e crawlers de IA indexem 100% do texto sem executar JS.
- **Slug de serviço ou cidade inexistente:** Qualquer parâmetro fora de `generateStaticParams` deve retornar `notFound()` (HTTP 404).
- **Redução de movimento (`prefers-reduced-motion`):** Animações de transição e elevação de cards devem ser desabilitadas/suavizadas quando o usuário tiver essa preferência ativa no sistema.
- **Troca de dados da empresa:** Alterar nome, domínio ou telefone em `src/config/site.ts` / `.env` deve refletir automaticamente em metadados, canonicals, `sitemap.xml`, JSON-LD, Footer, Header e links do WhatsApp.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A aplicação DEVE utilizar **Next.js App Router** com TypeScript strict e renderização Server-Side (RSC + SSG/ISR via `generateStaticParams`) para todas as 13 rotas públicas (`/`, 5 `/servicos/[slug]`, 7 `/atendimento/[cidade]`).
- **FR-002**: A aplicação DEVE centralizar todos os dados institucionais da marca (placeholder `"BGClean"`, domínio, WhatsApp DDD 17, horário de atendimento, e-mail e endereço) em `src/config/site.ts` com suporte a sobrescrita via variáveis de ambiente (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `LEAD_WEBHOOK_URL`).
- **FR-003**: A aplicação DEVE implementar fielmente os tokens do Design System do Stitch (`projects/8308930148891573321`), incluindo paleta WCAG AA (`#FFFFFF`, `#F8FAFC`, `#0F172A`, `#0284C7`, `#006398`, `#10B981`, `#002113`, `#475569`, `#E2E8F0`), tipografia (`Plus Jakarta Sans` + `Inter` via `next/font/google` com `display: "swap"`), grid `max-w-[1280px]`, raios (`6px/12px/16px/24px/9999px`) e espaçamentos (`8px` scale).
- **FR-004**: A página inicial (`/`) DEVE conter as 9 seções obrigatórias definidas em `docs/design_system_e_estrutura_de_layout.md` alinhadas à tela `CleanPro Especializada — Landing Page` do Stitch.
- **FR-005**: As 5 páginas de serviço (`/servicos/[slug]`) DEVEM reproduzir a estrutura e hierarquia visual das 5 telas de detalhes do Stitch, adaptando a marca para `siteConfig.name` e garantindo `<h1>` único, processo técnico, benefícios, FAQ específico e CTAs de WhatsApp contextualizados.
- **FR-006**: As 7 páginas de atendimento local (`/atendimento/[cidade]`) DEVEM reutilizar o sistema de componentes das telas de serviço, com conteúdo regionalizado exclusivo para cada cidade do DDD 17 (`sao-jose-do-rio-preto`, `bady-bassitt`, `mirassol`, `cedral`, `catanduva`, `votuporanga`, `olimpia`), evitando conteúdo duplicado.
- **FR-007**: Todas as imagens extraídas do Stitch ou criadas para o site DEVEM ser salvas localmente em `public/images/` em formato `.webp`, com nomes descritivos em kebab-case contendo serviço e cidade (ex.: `antes-depois-polimento-marmore-sao-jose-do-rio-preto.webp`), renderizadas via `next/image` com `width`/`height` explícitos e atributo `alt` técnico + localização.
- **FR-008**: Todo CTA de WhatsApp DEVE utilizar utilitário compartilhado (`buildWhatsAppUrl`) que gera links `https://wa.me/...` com mensagem dinâmica contendo o serviço e/ou cidade da página atual.
- **FR-009**: O formulário de orçamento rápido DEVE ser processado por uma Next.js Server Action validada com Zod (`Nome`, `WhatsApp` DDD 17, `Serviço Desejado`, `Cidade/Bairro`), disparar webhook opcional (`LEAD_WEBHOOK_URL`) com timeout seguro e retornar a URL formatada do WhatsApp.
- **FR-010**: A aplicação DEVE gerar automaticamente `/sitemap.xml` (Next.js Metadata Route), `/robots.txt` (liberando `GPTBot`, `OAI-SearchBot`, `PerplexityBot`, `Google-Extended`) e disponibilizar `/llms.txt` (em `public/llms.txt` ou Route Handler sincronizado com `siteConfig`, `services` e `cities`).
- **FR-011**: Cada página DEVE injetar no servidor blocos `<script type="application/ld+json">` válidos contendo `HomeAndConstructionBusiness`, `FAQPage` (sincronizado com o FAQ visível da página) e `BreadcrumbList` (nas subpáginas).

### Key Entities

- **SiteConfig**: Identidade institucional da empresa (nome, razão social, slogan, domínio canônico, WhatsApp, telefone formatado, horário de atendimento, cidade sede, bairros de referência).
- **ServiceItem**: Representação de cada um dos 5 serviços core (slug, título, subtítulo, descrição técnica curta e completa, etapas do processo, benefícios, equipamentos/produtos, casos Antes/Depois, FAQ específico com respostas de 40–60 palavras, metadados SEO, imagem `.webp` e `alt`).
- **CityItem**: Representação de cada uma das 7 cidades do DDD 17 (slug, nome, UF, é sede?, observação de deslocamento, bairros/condomínios de referência, texto introdutório único voltado a GEO, FAQ local, metadados SEO).
- **Testimonial**: Prova social localizada (nome do cliente, bairro/condomínio, cidade, serviço realizado, avaliação 5 estrelas, texto do depoimento).
- **BeforeAfterComparison**: Caso comparativo visual (id, título, serviço relacionado, descrição técnica, imagem Antes `.webp`, imagem Depois `.webp`, textos `alt` descritivos).
- **QuoteRequest**: Dados validados do formulário de orçamento rápido (`name`, `whatsapp`, `serviceSlug`, `location`, `sourcePath`).

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% das 13 rotas públicas (`/`, 5 serviços, 7 cidades) são pré-renderizadas no build (`npm run build` sem erros) e retornam HTML completo no servidor com exatamente 1 `<h1>`, `<title>`, `<meta name="description">` e `<link rel="canonical">` únicos.
- **SC-002**: 100% das páginas passam em validação estrutural de JSON-LD (`HomeAndConstructionBusiness`, `FAQPage` sincronizado com o DOM e `BreadcrumbList` nas subpáginas).
- **SC-003**: `/robots.txt`, `/sitemap.xml` (com 13 URLs e prioridades 1.0 / 0.9 / 0.8) e `/llms.txt` respondem HTTP 200 com conteúdo integralmente alinhado às diretrizes de `docs/`.
- **SC-004**: Lighthouse / Core Web Vitals em build de produção atingem `LCP < 2.5s`, `CLS = 0`, `INP < 200ms`, SEO >= 95 e Acessibilidade >= 95.
- **SC-005**: 100% das imagens em `public/images/` estão em `.webp`, seguem nomenclatura descritiva SEO e possuem `alt` técnico com localização.
- **SC-006**: O fluxo completo do formulário de orçamento valida entradas inválidas e, em entradas válidas, gera corretamente o link de WhatsApp formatado em menos de 300ms (sem bloquear mesmo se o webhook estiver offline).

---

## Assumptions

- Os dados institucionais reais da BGClean (domínio final, número real de WhatsApp DDD 17, CNPJ/endereço exato) serão inseridos posteriormente via `src/config/site.ts` e `.env`; o projeto inicia com placeholders consistentes da `"BGClean"`.
- As 6 telas do projeto Stitch `projects/8308930148891573321` permanecem acessíveis via StitchMCP durante a fase de implementação para extração fiel de estrutura, copy de apoio e assets visuais.
- O MVP não requer autenticação de usuários, painel administrativo ou persistência em banco de dados; integrações futuras com CRM ocorrerão via `LEAD_WEBHOOK_URL`.
