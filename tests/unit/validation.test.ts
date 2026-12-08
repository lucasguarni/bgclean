import { afterEach, describe, expect, it, vi } from "vitest";
import { submitQuoteAction } from "@/actions/submit-quote";
import { formatBrazilPhone, quoteRequestSchema } from "@/lib/validation";

describe("validation & submitQuoteAction", () => {
  afterEach(() => {
    delete process.env.LEAD_WEBHOOK_URL;
    vi.restoreAllMocks();
  });

  it("formats Brazilian phone numbers progressively", () => {
    expect(formatBrazilPhone("")).toBe("");
    expect(formatBrazilPhone("17")).toBe("(17");
    expect(formatBrazilPhone("179999")).toBe("(17) 9999");
    expect(formatBrazilPhone("1732221111")).toBe("(17) 3222-1111");
    expect(formatBrazilPhone("17999998888")).toBe("(17) 99999-8888");
  });

  it("rejects invalid quote payloads with field errors", async () => {
    const result = await submitQuoteAction({
      name: "A",
      whatsapp: "123",
      serviceSlug: "invalid",
      location: "",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.fieldErrors.name).toBeDefined();
      expect(result.fieldErrors.whatsapp).toBeDefined();
      expect(result.fieldErrors.serviceSlug).toBeDefined();
      expect(result.fieldErrors.location).toBeDefined();
    }
  });

  it("succeeds and builds formatted WhatsApp URL when no webhook is configured", async () => {
    const valid = quoteRequestSchema.parse({
      name: "Carlos Eduardo",
      whatsapp: "(17) 99876-5432",
      serviceSlug: "limpeza-pos-obra",
      location: "Damha - Rio Preto",
    });
    expect(valid.whatsapp).toBe("17998765432");

    const result = await submitQuoteAction({
      name: "Carlos Eduardo",
      whatsapp: "(17) 99876-5432",
      serviceSlug: "limpeza-pos-obra",
      location: "Damha - Rio Preto",
      sourcePath: "/servicos/limpeza-pos-obra",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.webhookDelivered).toBe(false);
      expect(result.whatsappUrl).toContain("https://wa.me/");
      expect(decodeURIComponent(result.whatsappUrl)).toContain("Limpeza Pós-Obra");
    }
  });

  it("delivers webhook when LEAD_WEBHOOK_URL is configured and returns ok", async () => {
    process.env.LEAD_WEBHOOK_URL = "https://hooks.example.com/lead";
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    const result = await submitQuoteAction({
      name: "Fernanda Costa",
      whatsapp: "(17) 99123-4567",
      serviceSlug: "recuperacao-de-marmore",
      location: "Mirassol",
    });

    expect(fetchSpy).toHaveBeenCalledOnce();
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.webhookDelivered).toBe(true);
    }
  });

  it("never blocks WhatsApp conversion when webhook throws an error", async () => {
    process.env.LEAD_WEBHOOK_URL = "https://hooks.example.com/down";
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Network timeout"));

    const result = await submitQuoteAction({
      name: "João Pedro",
      whatsapp: "(17) 99222-3333",
      serviceSlug: "limpeza-box-banheiro",
      location: "Bady Bassitt",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.webhookDelivered).toBe(false);
      expect(result.whatsappUrl).toContain("https://wa.me/");
    }
  });
});
