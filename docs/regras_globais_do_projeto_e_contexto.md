# Contexto Geral e Diretrizes para Agentes de Desenvolvimento

## 1. Visão Geral do Projeto
Você está desenvolvendo a aplicação web e Landing Page de alta conversão para uma empresa especializada em **limpeza técnica, higienização e restauração de superfícies**, com foco estratégico na região de **São José do Rio Preto - SP (DDD 17)**.

### Serviços Principais (Core Business)
1. **Higienização de Estofados** (sofás, poltronas, colchões, cadeiras).
2. **Recuperação de Mármore** (polimento, cristalização, remoção de manchas e restauração de brilho).
3. **Limpeza Pós-Obra** (remoção de respingos de tinta, cimento, rejunte e poeira fina sem danificar acabamentos).
4. **Limpeza e Recuperação de Box de Banheiro** (remoção de calcário, gordura e sabão incrustado, devolvendo transparência).
5. **Limpeza e Higienização de Tapetes e Cortinas** (lavagem técnica para fibras delicadas e pesadas).

---

## 2. Regras de Ouro de Desenvolvimento
- **Mobile-First e Performance:** Core Web Vitals (LCP < 2.5s, CLS = 0, INP < 200ms) são obrigatórios. Utilize imagens otimizadas (`.webp` / `.avif`), lazy loading abaixo da dobra e fontes com `display=swap`.
- **Semântica HTML5 Estrita:** Use apenas um `<h1>` por página. Estruture seções com `<header>`, `<main>`, `<section>`, `<article>`, `<aside>` e `<footer>`.
- **Foco em Conversão (CRO):** Todos os CTAs primários devem direcionar para o WhatsApp com mensagens pré-preenchidas dinâmicas identificando o serviço e a cidade da página atual, ou para o formulário rápido de orçamento.
- **Tom de Voz do Copy:** Técnico, confiável, transparente e regionalizado. Evite adjetivos genéricos ("o melhor", "incrível"); descreva processos, equipamentos e problemas resolvidos.

---

## 3. Cobertura Geográfica (DDD 17)
Sempre considere o contexto regional ao gerar textos, metadados e rotas:
- **Cidade Âncora:** São José do Rio Preto - SP.
- **Cidades Satélites Prioritárias:** Bady Bassitt, Mirassol, Catanduva, Votuporanga, Olímpia e Cedral.
- **Bairros/Condomínios de Referência (Prova Social):** Damha, Quinta do Golfe, Georgina Business Park, Redentora, Vila Imperial.

---

## 4. Documentação de Apoio
Antes de criar componentes, rotas ou textos, consulte os arquivos específicos do projeto:
- `docs/design-system.md`: Paleta de cores, tipografia, componentes de UI e layout.
- `docs/seo-geo-guidelines.md`: Regras de SEO On-Page, URLs locais, Schema.org (JSON-LD) e otimização para LLMs.
- `docs/llms-txt-spec.md`: Especificação do arquivo `/llms.txt` que deve ser gerado na pasta `public/`.