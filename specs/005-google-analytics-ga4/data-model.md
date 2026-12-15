# Data Model: GA4 Analytics Events

**Feature**: `005-google-analytics-ga4` | **Date**: 2026-12-15

```ts
export type WhatsAppCtaLocation =
  | "header"
  | "header_mobile"
  | "hero"
  | "floating_mobile"
  | "footer"
  | "quote_form_direct"
  | "quote_form_fallback"
  | "service_hero"
  | "city_hero";

export interface QuoteSubmitEvent {
  readonly serviceSlug: string;
  readonly serviceName: string;
  readonly sourcePath: string;
}

export interface WhatsAppClickEvent {
  readonly ctaLocation: WhatsAppCtaLocation;
  readonly serviceName?: string;
  readonly cityName?: string;
}
```
