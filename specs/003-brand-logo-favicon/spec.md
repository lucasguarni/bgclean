# Feature Specification: Identidade Visual Oficial (Logo Isolada, Favicon e Schema.org)

**Feature Branch**: `003-brand-logo-favicon`

**Created**: 2026-12-08

**Status**: Approved (Ready for Implementation)

**Input**: Isolar a logo oficial da BG Clean (ícone da casinha + onda + gota/brilhos + "BG CLEAN / LIMPEZA ESPECIALIZADA", sem o slogan manuscrito) a partir do cartão de visitas enviado, gerar favicon multi-formato (`favicon.ico`, `icon.png`, `apple-icon.png`) com o símbolo em fundo branco arredondado, atualizar `StickyHeader` e `Footer` (com versão clara de alto contraste para o fundo `#0F172A`) e vincular a logo oficial no Schema.org JSON-LD.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Logo Oficial nos Blocos Institucionais (StickyHeader e Footer) (Priority: P1) 🎯 MVP

Como visitante da plataforma BGClean em desktop ou mobile, quero ver a logo oficial da marca no cabeçalho fixo (fundo claro) e no rodapé (fundo escuro `#0F172A` com alto contraste), sem distorção, sem fundo recortado visível e sem layout shift (`CLS = 0`).

**Why this priority**: Substitui o placeholder genérico (`Sparkles`) pela identidade real da empresa, elevando confiança visual e reconhecimento imediato.

**Independent Test**: Carregar `/` e subpáginas em desktop e mobile, verificar a renderização de `logo-bgclean-limpeza-especializada-sao-jose-do-rio-preto.webp` no Header e `logo-bgclean-limpeza-especializada-clara-sao-jose-do-rio-preto.webp` no Footer com dimensões explícitas, `alt` técnico/regional e zero violações `axe-core`.

**Acceptance Scenarios**:

1. **Given** um visitante acessa qualquer página, **When** visualiza o `StickyHeader`, **Then** vê a logo oficial isolada com fundo transparente, `width`/`height` explícitos, unidade `rem` e link acessível para `/`.
2. **Given** um visitante rola até o `Footer` (`#0F172A`), **When** visualiza a identidade da marca, **Then** vê a versão clara da logo oficial com contraste nítido sobre o azul-marinho escuro.

---

### User Story 2 - Favicon e Apple Touch Icon Oficiais (Priority: P1)

Como usuário navegando em abas do navegador (modo claro ou escuro) ou salvando o site no celular, quero identificar instantaneamente a BGClean pelo símbolo oficial (casinha + onda + gota/brilhos) em fundo branco arredondado.

**Why this priority**: Garante presença profissional em abas, favoritos, SERP mobile do Google e atalhos iOS/Android.

**Independent Test**: Verificar HTTP 200 em `/favicon.ico`, `/icon.png` e `/apple-icon.png` e a presença das tags `<link rel="icon">` e `<link rel="apple-touch-icon">` no `<head>`.

**Acceptance Scenarios**:

1. **Given** o navegador solicita `/favicon.ico`, `/icon.png` ou `/apple-icon.png`, **When** o servidor responde, **Then** retorna HTTP 200 com o ícone oficial nítido (casinha + onda + gota/brilhos em fundo branco arredondado).

---

### User Story 3 - Logo Oficial no Grafo de Entidade Schema.org (Priority: P2)

Como motor de busca (Google Knowledge Graph) ou LLM, quero ler a URL oficial da logo dentro do JSON-LD `HomeAndConstructionBusiness` (`logo` e `image`) e `Brand` (`logo`).

**Why this priority**: Reforça a desambiguação de entidade regional (DDD 17) e habilita exibição da logo oficial em rich results.

**Independent Test**: Inspecionar o JSON-LD no HTML SSR e validar `logo` (`ImageObject` com URL absoluta) e `brand.logo`.

**Acceptance Scenarios**:

1. **Given** qualquer página pública é inspecionada, **When** o JSON-LD `HomeAndConstructionBusiness` é parseado, **Then** contém `logo` apontando para `${siteConfig.domain}/images/logo-bgclean-limpeza-especializada-sao-jose-do-rio-preto.webp`.

---

### Edge Cases

- **Contraste no Footer escuro (`#0F172A`):** O texto azul-marinho original (`#0A2D5C`) sobre `#0F172A` ficaria ilegível; a versão clara converte os pixels azul-marinho escuro para branco puro (`#FFFFFF`) preservando os tons de ciano brilhante.
- **Unidade `rem`:** Alturas e larguras estilísticas no CSS/Tailwind devem usar exclusivamente `rem` (zero `px`).

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Isolar a logo oficial sem o slogan manuscrito em fundo transparente como `public/images/logo-bgclean-limpeza-especializada-sao-jose-do-rio-preto.webp` e gerar a versão clara para fundo escuro em `public/images/logo-bgclean-limpeza-especializada-clara-sao-jose-do-rio-preto.webp`.
- **FR-002**: Gerar `src/app/favicon.ico` (multi-size 16/32/48), `src/app/icon.png` (512x512) e `src/app/apple-icon.png` (180x180) contendo o símbolo da casinha + onda + gota/brilhos em fundo branco arredondado.
- **FR-003**: Atualizar `src/config/site.ts` expondo `logo` (`defaultSrc`, `lightSrc`, `width`, `height`, `alt`) e atualizar `src/lib/schema.ts` adicionando `logo` (`ImageObject`) e `brand.logo`.
- **FR-004**: Atualizar `StickyHeader.tsx` e `Footer.tsx` substituindo o ícone placeholder pela logo oficial via `next/image` com `alt` descritivo e dimensões explícitas (`CLS = 0`).

### Key Entities

- **SiteLogoConfig**: `defaultSrc`, `lightSrc`, `width`, `height`, `alt`.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Header e Footer exibem a logo oficial isolada sem artefatos de fundo e sem regressão de `CLS = 0` ou WCAG 2.2 AA (`0` violações `axe-core`).
- **SC-002**: `/favicon.ico`, `/icon.png` e `/apple-icon.png` respondem HTTP 200 no build de produção.
- **SC-003**: `HomeAndConstructionBusiness` JSON-LD expõe `logo` oficial e todos os quality gates (`lint`, `type-check`, `test:coverage >= 90%`, `build`, `test:e2e`) passam integralmente.

---

## Assumptions

- A extração pixel-a-pixel via `sharp` a partir do cartão de visitas enviado (`1024x682`) preserva 100% da geometria e tipografia originais da marca BG Clean.
