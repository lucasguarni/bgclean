# Data Model: Service Pages Local SEO & Topical Authority Depth

## Extended `ServiceItem` Contract (`src/data/services.ts`)

```ts
export interface ServiceChecklistGroup {
  readonly title: string;
  readonly items: readonly string[];
}

export interface ServiceComparisonRow {
  readonly criterion: string;
  readonly technical: string;
  readonly common: string;
}

export interface ServiceProfileItem {
  readonly title: string;
  readonly description: string;
}

export interface ServiceItem {
  // ... existing fields preserved ...
  readonly detailedChecklist: {
    readonly heading: string;
    readonly intro: string;
    readonly groups: readonly ServiceChecklistGroup[];
  };
  readonly comparison: {
    readonly heading: string;
    readonly intro: string;
    readonly technicalLabel: string;
    readonly commonLabel: string;
    readonly rows: readonly ServiceComparisonRow[];
  };
  readonly idealProfiles: {
    readonly heading: string;
    readonly items: readonly ServiceProfileItem[];
  };
}
```

## `Service` JSON-LD Output (`src/lib/schema.ts`)

- `@context`: `"https://schema.org"`
- `@type`: `"Service"`
- `@id`: `${siteConfig.domain}/servicos/${service.slug}#service`
- `name`: `${service.name} em São José do Rio Preto (Rio Preto)`
- `serviceType`: `service.name`
- `description`: `service.entityLeadParagraph`
- `url`: `${siteConfig.domain}/servicos/${service.slug}`
- `provider`: `{ "@id": "${siteConfig.domain}/#organization" }`
- `areaServed`:
  1. `{ "@type": "City", "name": "São José do Rio Preto", "alternateName": "Rio Preto", "addressRegion": "SP", "addressCountry": "BR" }`
  2. `{ "@type": "AdministrativeArea", "name": "Região Metropolitana de São José do Rio Preto (DDD 17)" }`
