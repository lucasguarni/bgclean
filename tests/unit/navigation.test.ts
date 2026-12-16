import { describe, expect, it } from "vitest";
import { resolveHeaderContext } from "@/lib/navigation";

describe("resolveHeaderContext", () => {
  it("uses local hash links on Home", () => {
    const ctx = resolveHeaderContext("/");
    expect(ctx.navLinks.every((link) => link.href.startsWith("#"))).toBe(true);
    expect(ctx.cityName).toBeUndefined();
    expect(ctx.serviceName).toBeUndefined();
  });

  it("keeps Serviços and Dúvidas Frequentes local on city routes and contextualizes WhatsApp", () => {
    const ctx = resolveHeaderContext("/atendimento/jaci");
    expect(ctx.navLinks.find((l) => l.label === "Serviços")?.href).toBe("#servicos");
    expect(ctx.navLinks.find((l) => l.label === "Dúvidas Frequentes")?.href).toBe("#faq");
    expect(ctx.navLinks.find((l) => l.label === "Antes e Depois")?.href).toBe("/#antes-e-depois");
    expect(ctx.cityName).toBe("Jaci - SP");
    expect(decodeURIComponent(ctx.whatsappUrl)).toContain("Jaci - SP");
  });

  it("keeps FAQ and Antes e Depois local on service routes when available and contextualizes WhatsApp", () => {
    const marbleCtx = resolveHeaderContext("/servicos/recuperacao-de-marmore");
    expect(marbleCtx.navLinks.find((l) => l.label === "Dúvidas Frequentes")?.href).toBe("#faq");
    expect(marbleCtx.navLinks.find((l) => l.label === "Antes e Depois")?.href).toBe(
      "#antes-e-depois"
    );
    expect(marbleCtx.serviceName).toContain("Mármore");
    expect(decodeURIComponent(marbleCtx.whatsappUrl)).toContain("Mármore");

    const posObraCtx = resolveHeaderContext("/servicos/limpeza-pos-obra");
    expect(posObraCtx.navLinks.find((l) => l.label === "Antes e Depois")?.href).toBe(
      "/#antes-e-depois"
    );
    expect(posObraCtx.navLinks.find((l) => l.label === "Dúvidas Frequentes")?.href).toBe("#faq");
  });

  it("falls back to Home anchors on unknown routes or null pathname", () => {
    const ctx = resolveHeaderContext("/outra-rota");
    expect(ctx.navLinks.every((link) => link.href.startsWith("/#"))).toBe(true);

    const nullCtx = resolveHeaderContext(null);
    expect(nullCtx.navLinks.every((link) => link.href.startsWith("#"))).toBe(true);
  });
});
