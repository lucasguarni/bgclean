import { afterEach, describe, expect, it, vi } from "vitest";
import { normalizeGaMeasurementId } from "@/config/site";
import {
  trackPageView,
  trackQuoteSubmit,
  trackWhatsAppClick,
} from "@/lib/analytics";

describe("GA4 analytics helpers", () => {
  afterEach(() => {
    delete window.gtag;
    vi.restoreAllMocks();
  });

  it("validates and normalizes GA4 Measurement IDs strictly", () => {
    expect(normalizeGaMeasurementId(undefined)).toBeUndefined();
    expect(normalizeGaMeasurementId("")).toBeUndefined();
    expect(normalizeGaMeasurementId("UA-12345-1")).toBeUndefined();
    expect(normalizeGaMeasurementId("G-123';alert(1)//")).toBeUndefined();
    expect(normalizeGaMeasurementId(" g-abc123xyz ")).toBe("G-ABC123XYZ");
  });

  it("is a safe no-op when window.gtag is not loaded", () => {
    expect(() => trackPageView("/")).not.toThrow();
    expect(() =>
      trackQuoteSubmit({
        serviceSlug: "limpeza-pos-obra",
        serviceName: "Limpeza Pós-Obra",
        sourcePath: "/",
      })
    ).not.toThrow();
    expect(() => trackWhatsAppClick({ ctaLocation: "hero" })).not.toThrow();
  });

  it("dispatches page_view, generate_lead (zero PII), and whatsapp_click events via gtag", () => {
    const gtagSpy = vi.fn();
    window.gtag = gtagSpy;

    trackPageView("/servicos/recuperacao-de-marmore");
    expect(gtagSpy).toHaveBeenCalledWith(
      "event",
      "page_view",
      expect.objectContaining({
        page_path: "/servicos/recuperacao-de-marmore",
      })
    );

    trackQuoteSubmit({
      serviceSlug: "recuperacao-de-marmore",
      serviceName: "Recuperação de Mármore, Granito, Pisos e Pedras",
      sourcePath: "/servicos/recuperacao-de-marmore",
    });
    expect(gtagSpy).toHaveBeenCalledWith("event", "generate_lead", {
      lead_source: "quote_form",
      service_slug: "recuperacao-de-marmore",
      service_name: "Recuperação de Mármore, Granito, Pisos e Pedras",
      source_path: "/servicos/recuperacao-de-marmore",
    });

    trackWhatsAppClick({
      ctaLocation: "service_hero",
      serviceName: "Limpeza Pós-Obra",
      cityName: "São José do Rio Preto",
    });
    expect(gtagSpy).toHaveBeenCalledWith("event", "whatsapp_click", {
      cta_location: "service_hero",
      service_name: "Limpeza Pós-Obra",
      city_name: "São José do Rio Preto",
    });
  });
});
