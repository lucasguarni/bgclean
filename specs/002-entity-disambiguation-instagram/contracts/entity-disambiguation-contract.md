# Contract: Entity Graph & `rel="me"` Signals

- **`HomeAndConstructionBusiness` JSON-LD**:
  - `legalName`: `"BGClean Limpeza Especializada"`
  - `alternateName`: array com variações regionais + `@bgclean_limpezaespecializada`
  - `sameAs`: inclui `"https://www.instagram.com/bgclean_limpezaespecializada"` (e URLs opcionais válidas)
  - `geo`: `{ "@type": "GeoCoordinates", latitude, longitude }`
  - `knowsAbout`: nomes dos 5 serviços core
- **`WebSite` JSON-LD** (`RootLayout`):
  - `@type: "WebSite"`, `url`, `name`, `inLanguage: "pt-BR"`, `publisher: { "@id": "<domain>/#organization" }`
- **HTML `<head>`**: `<link rel="me" href="https://www.instagram.com/bgclean_limpezaespecializada" />`
- **UI**: Links com `rel="me noopener noreferrer"` no `Footer` e `BeforeAfterShowcase` (sem `bg-whatsapp-emerald`).
- **`/llms.txt`**: Seção `"## Identidade Oficial e Desambiguação Regional (DDD 17)"` com URL e handle do Instagram.
