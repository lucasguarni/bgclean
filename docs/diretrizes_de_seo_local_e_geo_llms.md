# Diretrizes de SEO Local (DDD 17) e GEO (Otimização para LLMs)

## 1. Arquitetura de Rotas e Silos Locais
Para maximizar o ranqueamento orgânico na região 17 sem canibalização de palavras-chave, implemente a seguinte estrutura de rotas:

- `/` -> Home (Foco principal: **São José do Rio Preto - SP** + visão geral dos 5 serviços).
- `/servicos/higienizacao-de-estofados` -> Página dedicada do serviço.
- `/servicos/recuperacao-de-marmore` -> Página dedicada do serviço.
- `/servicos/limpeza-pos-obra` -> Página dedicada do serviço.
- `/servicos/limpeza-box-banheiro` -> Página dedicada do serviço.
- `/servicos/limpeza-tapetes-cortinas` -> Página dedicada do serviço.
- `/atendimento/[cidade]` -> Rotas dinâmicas ou estáticas (SSG) para cidades da região:
  - `/atendimento/sao-jose-do-rio-preto`
  - `/atendimento/bady-bassitt`
  - `/atendimento/mirassol`
  - `/atendimento/catanduva`
  - `/atendimento/votuporanga`
  - `/atendimento/olimpia`

## 2. Otimização para Motores Generativos (GEO / LLMs)
Modelos como ChatGPT, Perplexity e Google Gemini extraem fatos estruturados e relações de entidades (`Empresa -> Serviço -> Localização`).

- **Clareza de Entidades:** Nos primeiros parágrafos de cada página, estabeleça explicitamente quem realiza o serviço, qual técnica é utilizada e quais cidades são atendidas.
- **Respostas Diretas no FAQ:** Toda pergunta no componente FAQ deve ser respondida imediatamente na primeira frase, sem rodeios comerciais, mantendo entre 40 e 60 palavras.
- **Nomenclatura de Imagens:** Nunca use nomes genéricos (`img1.jpg`). Use padrões descritivos:
  - `antes-depois-polimento-marmore-sao-jose-do-rio-preto.webp`
  - `higienizacao-sofa-linho-rio-preto.webp`
  - Todo `<img>` deve possuir atributo `alt` descrevendo a ação técnica e a cidade.

## 3. Dados Estruturados Obrigatórios (JSON-LD)
Injete dinamicamente no `<head>` de cada página um script `application/ld+json` contendo:
1. `@type: "HomeAndConstructionBusiness"` (com `areaServed` listando as cidades do DDD 17 e `hasOfferCatalog` com os 5 serviços).
2. `@type: "FAQPage"` (sincronizado exatamente com as perguntas e respostas visíveis no componente FAQ da página).
3. `@type: "BreadcrumbList"` nas subpáginas de serviços e cidades.

## 4. Configurações de Rastreamento (`robots.txt` e `sitemap.xml`)
- **Sitemap:** Gerar `sitemap.xml` automático incluindo todas as rotas de serviços e cidades com `priority: 0.9` para serviços e `0.8` para cidades.
- **Robots.txt:** Garantir acesso irrestrito aos crawlers de busca e crawlers de IA:
  ```txt
  User-agent: *
  Allow: /

  User-agent: GPTBot
  Allow: /

  User-agent: OAI-SearchBot
  Allow: /

  User-agent: PerplexityBot
  Allow: /

  User-agent: Google-Extended
  Allow: /
  ```