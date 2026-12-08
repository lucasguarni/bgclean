import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

describe("whatsapp helpers", () => {
  it("builds default regional message when no options are provided", () => {
    const message = buildWhatsAppMessage();
    expect(message).toContain(siteConfig.name);
    expect(message).toContain(siteConfig.headquartersCity);
  });

  it("builds message with service only", () => {
    const message = buildWhatsAppMessage({ serviceName: "Recuperação de Mármore" });
    expect(message).toContain("Recuperação de Mármore");
    expect(message).toContain(siteConfig.headquartersCity);
  });

  it("builds message with city only", () => {
    const message = buildWhatsAppMessage({ cityName: "Bady Bassitt - SP" });
    expect(message).toContain("Bady Bassitt - SP");
  });

  it("builds message with service and city", () => {
    const message = buildWhatsAppMessage({
      serviceName: "Limpeza Pós-Obra",
      cityName: "Cedral - SP",
    });
    expect(message).toContain("Limpeza Pós-Obra");
    expect(message).toContain("Cedral - SP");
  });

  it("builds structured quote message when customer details are present", () => {
    const message = buildWhatsAppMessage({
      customerName: "Mariana Oliveira",
      customerWhatsapp: "(17) 99999-8888",
      serviceName: "Higienização de Estofados",
      cityName: "Damha - Rio Preto",
    });
    expect(message).toContain("Nome: Mariana Oliveira");
    expect(message).toContain("WhatsApp: (17) 99999-8888");
    expect(message).toContain("Serviço: Higienização de Estofados");
    expect(message).toContain("Cidade/Bairro: Damha - Rio Preto");
  });

  it("generates a valid wa.me URL with encoded text", () => {
    const url = buildWhatsAppUrl({ serviceName: "Limpeza Pós-Obra" });
    expect(url.startsWith(`https://wa.me/${siteConfig.whatsappNumber}?text=`)).toBe(true);
    expect(decodeURIComponent(url)).toContain("Limpeza Pós-Obra");
  });
});
