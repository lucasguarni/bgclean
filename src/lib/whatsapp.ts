import { siteConfig } from "@/config/site";

export interface WhatsAppMessageOptions {
  readonly serviceName?: string;
  readonly cityName?: string;
  readonly customerName?: string;
  readonly customerWhatsapp?: string;
}

export function buildWhatsAppMessage(options: WhatsAppMessageOptions = {}): string {
  const { serviceName, cityName, customerName, customerWhatsapp } = options;

  if (customerName) {
    const parts = [
      `Olá, ${siteConfig.name}! Gostaria de solicitar um orçamento.`,
      `Nome: ${customerName}`,
    ];
    if (customerWhatsapp) {
      parts.push(`WhatsApp: ${customerWhatsapp}`);
    }
    if (serviceName) {
      parts.push(`Serviço: ${serviceName}`);
    }
    if (cityName) {
      parts.push(`Cidade/Bairro: ${cityName}`);
    }
    return parts.join("\n");
  }

  if (serviceName && cityName) {
    return `Olá, ${siteConfig.name}! Gostaria de solicitar um orçamento para ${serviceName} em ${cityName}.`;
  }

  if (serviceName) {
    return `Olá, ${siteConfig.name}! Gostaria de solicitar um orçamento para ${serviceName} na região de ${siteConfig.headquartersCity}.`;
  }

  if (cityName) {
    return `Olá, ${siteConfig.name}! Gostaria de solicitar um orçamento de limpeza técnica em ${cityName}.`;
  }

  return `Olá, ${siteConfig.name}! Gostaria de solicitar um orçamento de limpeza técnica em ${siteConfig.headquartersCity} e região.`;
}

export function buildWhatsAppUrl(options: WhatsAppMessageOptions = {}): string {
  const text = buildWhatsAppMessage(options);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
