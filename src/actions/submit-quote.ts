"use server";

import { getServiceBySlug } from "@/data/services";
import { formatBrazilPhone, quoteRequestSchema } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export type QuoteFieldName = "name" | "whatsapp" | "serviceSlug" | "location";

export type QuoteActionResult =
  | {
      readonly success: true;
      readonly whatsappUrl: string;
      readonly webhookDelivered: boolean;
      readonly message: string;
    }
  | {
      readonly success: false;
      readonly fieldErrors: Partial<Record<QuoteFieldName, string>>;
      readonly message: string;
    };

export async function submitQuoteAction(rawInput: unknown): Promise<QuoteActionResult> {
  const parsed = quoteRequestSchema.safeParse(rawInput);

  if (!parsed.success) {
    const fieldErrors: Partial<Record<QuoteFieldName, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (
        key === "name" ||
        key === "whatsapp" ||
        key === "serviceSlug" ||
        key === "location"
      ) {
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
    }

    return {
      success: false,
      fieldErrors,
      message: "Revise os campos destacados antes de enviar seu orçamento.",
    };
  }

  const { name, whatsapp, serviceSlug, location, sourcePath } = parsed.data;
  const service = getServiceBySlug(serviceSlug);
  const serviceName = service?.name ?? serviceSlug;
  const formattedWhatsapp = formatBrazilPhone(whatsapp);

  let webhookDelivered = false;
  const webhookUrl = process.env.LEAD_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          whatsapp,
          whatsappFormatted: formattedWhatsapp,
          serviceSlug,
          serviceName,
          location,
          sourcePath: sourcePath ?? "/",
          submittedAt: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(3000),
      });
      webhookDelivered = response.ok;
    } catch {
      webhookDelivered = false;
    }
  }

  const whatsappUrl = buildWhatsAppUrl({
    customerName: name,
    customerWhatsapp: formattedWhatsapp,
    serviceName,
    cityName: location,
  });

  return {
    success: true,
    whatsappUrl,
    webhookDelivered,
    message:
      "Redirecionando para o WhatsApp com seu orçamento pronto. Se não abrir automaticamente, clique no botão abaixo.",
  };
}
