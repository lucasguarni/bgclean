# Data Model: Entity Disambiguation & Official Social Profiles

**Feature**: `002-entity-disambiguation-instagram` | **Date**: 2026-12-08

```ts
export interface SiteSocialConfig {
  readonly instagramUrl: string;
  readonly instagramHandle: string;
  readonly googleBusinessProfileUrl?: string;
  readonly facebookUrl?: string;
  readonly sameAs: readonly string[];
}

export interface GeoCoordinatesConfig {
  readonly latitude: number;
  readonly longitude: number;
}
```
- `siteConfig.legalName`: `"BGClean Limpeza Especializada"`
- `siteConfig.alternateNames`: `["BGClean Limpeza Especializada", "BGClean São José do Rio Preto", "BGClean DDD 17", "@bgclean_limpezaespecializada"]`
- `siteConfig.social.sameAs`: lista deduplicada contendo sempre `instagramUrl` + URLs opcionais configuradas via `.env`.
