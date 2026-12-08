# Feature Specification: Desambiguação de Entidade DDD 17 & Instagram Oficial (`@bgclean_limpezaespecializada`)

**Feature Branch**: `002-entity-disambiguation-instagram`

**Created**: 2026-12-08

**Status**: Approved (Ready for Implementation)

**Input**: Garantir que buscas na região DDD 17 (São José do Rio Preto - SP e 117 cidades) associem de forma inequívoca a entidade BGClean ao Instagram oficial `https://www.instagram.com/bgclean_limpezaespecializada` em motores de busca (Google) e LLMs (ChatGPT, Perplexity, Gemini), diferenciando-a de empresas homônimas em outras regiões do Brasil.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Grafo de Entidade e `sameAs` para Google e LLMs (Priority: P1) 🎯 MVP

Como um motor de busca (Googlebot) ou motor generativo (ChatGPT, Perplexity, Gemini), quero encontrar sinais estruturados e inequívocos (`sameAs`, `alternateName`, `geo`, `WebSite`, `brand` e `/llms.txt`) vinculando a BGClean de São José do Rio Preto - SP (DDD 17) ao perfil `https://www.instagram.com/bgclean_limpezaespecializada`, distinguindo-a de empresas homônimas de outras regiões brasileiras.

**Why this priority**: É o sinal técnico de maior peso no Knowledge Graph e na resolução de entidades por LLMs.

**Independent Test**: Inspecionar o JSON-LD no HTML SSR de `/`, `/servicos/*` e `/atendimento/*` e consultar `/llms.txt`, verificando `sameAs`, `alternateName`, `geo`, `WebSite` e a seção de desambiguação regional.

**Acceptance Scenarios**:

1. **Given** qualquer página pública da BGClean é requisitada, **When** o HTML SSR é inspecionado, **Then** o JSON-LD `HomeAndConstructionBusiness` inclui `sameAs` contendo `"https://www.instagram.com/bgclean_limpezaespecializada"`, `legalName: "BGClean Limpeza Especializada"`, `alternateName` com variações regionais (`"BGClean São José do Rio Preto"`, `"BGClean DDD 17"`, `"@bgclean_limpezaespecializada"`) e `geo` (`GeoCoordinates` de São José do Rio Preto - SP).
2. **Given** um agente de IA solicita `/llms.txt`, **When** lê o Markdown, **Then** encontra a seção explícita `"Identidade Oficial e Desambiguação Regional (DDD 17)"` apontando o Instagram oficial `@bgclean_limpezaespecializada` e esclarecendo que a empresa atua exclusivamente na região DDD 17 (distinta de homônimas em outras regiões).

---

### User Story 2 - Vinculação `rel="me"` e Presença Discreta na UI sem Comprometer CRO (Priority: P1)

Como visitante ou crawler, quero confirmar visual e semanticamente o Instagram oficial `@bgclean_limpezaespecializada` no `<head>`, no Footer e na seção Antes e Depois, mantendo o WhatsApp como único CTA principal verde-esmeralda.

**Why this priority**: Reforça a verificação bidirecional de identidade (`rel="me"`) e aumenta confiança social (prova de resultados reais) sem diluir a conversão principal.

**Independent Test**: Verificar `<link rel="me" href="https://www.instagram.com/bgclean_limpezaespecializada">` no `<head>`, o link `rel="me noopener noreferrer"` no Footer e o link contextual na seção `BeforeAfterShowcase`, além da pergunta oficial no FAQ da Home.

**Acceptance Scenarios**:

1. **Given** um visitante acessa qualquer página, **When** visualiza o Footer ou o `<head>`, **Then** encontra o link oficial do Instagram `@bgclean_limpezaespecializada` com atributo `rel="me"`.
2. **Given** um visitante visualiza a seção Antes e Depois na Home ou em serviços, **When** rola abaixo dos comparativos, **Then** encontra um link discreto para `@bgclean_limpezaespecializada` sem cor verde-esmeralda (reservada ao WhatsApp).
3. **Given** um visitante ou LLM lê o FAQ da Home, **When** busca pelo Instagram oficial, **Then** encontra resposta direta (40–60 palavras) sincronizada com o `FAQPage` JSON-LD confirmando `@bgclean_limpezaespecializada` como canal oficial da BGClean no DDD 17.

---

### Edge Cases

- **Perfis futuros (Google Meu Negócio / Facebook):** Variáveis de ambiente opcionais (`NEXT_PUBLIC_GOOGLE_BUSINESS_URL`, `NEXT_PUBLIC_FACEBOOK_URL`) vazias não devem injetar strings vazias ou URLs inválidas no array `sameAs`.
- **Unidade `rem`:** Qualquer novo elemento visual adicionado no Footer ou `BeforeAfterShowcase` deve utilizar exclusivamente `rem` (zero `px`).

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `src/config/site.ts` DEVE centralizar `social.instagramUrl` (`https://www.instagram.com/bgclean_limpezaespecializada`), `social.instagramHandle` (`@bgclean_limpezaespecializada`), campos opcionais via `.env` (`NEXT_PUBLIC_GOOGLE_BUSINESS_URL`, `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_GEO_LAT`, `NEXT_PUBLIC_GEO_LNG`), `legalName` (`BGClean Limpeza Especializada`), `alternateNames` e `sameAs` filtrado (somente URLs válidas não vazias).
- **FR-002**: `buildBusinessSchema` DEVE emitir `sameAs`, `alternateName`, `brand`, `geo` (`GeoCoordinates`) e `knowsAbout` (5 serviços), e `buildWebsiteSchema` DEVE emitir `@type: "WebSite"` referenciando `publisher: { "@id": "<domain>/#organization" }` no `RootLayout`.
- **FR-003**: `RootLayout` DEVE incluir `<link rel="me" href={siteConfig.social.instagramUrl} />` no `<head>`.
- **FR-004**: `Footer` e `BeforeAfterShowcase` DEVEM exibir links discretos para `@bgclean_limpezaespecializada` com `rel="me noopener noreferrer"`, sem usar `bg-whatsapp-emerald`.
- **FR-005**: `HOME_FAQS` DEVE incluir pergunta/resposta (40–60 palavras) confirmando o Instagram oficial `@bgclean_limpezaespecializada` para a região DDD 17, automaticamente sincronizada com `FAQPage` JSON-LD.
- **FR-006**: `buildLlmsTxt()` DEVE incluir seção dedicada de **Identidade Oficial e Desambiguação Regional (DDD 17)** citando `https://www.instagram.com/bgclean_limpezaespecializada`.

### Key Entities

- **SiteSocialConfig**: `instagramUrl`, `instagramHandle`, `googleBusinessProfileUrl?`, `facebookUrl?`, `sameAs: readonly string[]`.
- **GeoCoordinatesConfig**: `latitude: number`, `longitude: number`.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% das páginas públicas emitem `sameAs` com o Instagram oficial, `alternateName`, `geo` e `<link rel="me">`.
- **SC-002**: `/llms.txt` contém explicitamente `https://www.instagram.com/bgclean_limpezaespecializada` e nota de desambiguação regional DDD 17.
- **SC-003**: Todos os quality gates (`npm run lint`, `npm run type-check`, `npm run test:coverage >= 90%`, `npm run build`, `npm run test:e2e` com 0 violações axe-core) passam integralmente.

---

## Assumptions

- O proprietário adicionará posteriormente o link do site oficial na bio do Instagram `@bgclean_limpezaespecializada` e no Google Meu Negócio para fechar o ciclo bidirecional de verificação de entidade.
