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

type GtagParams = Record<string, string | number | boolean | undefined>;
type GtagFn = (command: "event" | "config" | "js", target: string | Date, params?: GtagParams) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

function sendGaEvent(eventName: string, params: GtagParams): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  const sanitized: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) {
      sanitized[key] = value;
    }
  }

  window.gtag("event", eventName, sanitized);
}

export function trackPageView(pagePath: string): void {
  sendGaEvent("page_view", {
    page_path: pagePath,
    page_location: typeof window !== "undefined" ? window.location.href : undefined,
  });
}

export function trackQuoteSubmit(event: QuoteSubmitEvent): void {
  sendGaEvent("generate_lead", {
    lead_source: "quote_form",
    service_slug: event.serviceSlug,
    service_name: event.serviceName,
    source_path: event.sourcePath,
  });
}

export function trackWhatsAppClick(event: WhatsAppClickEvent): void {
  sendGaEvent("whatsapp_click", {
    cta_location: event.ctaLocation,
    service_name: event.serviceName,
    city_name: event.cityName,
  });
}
