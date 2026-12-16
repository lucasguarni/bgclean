import { getCityBySlug } from "@/data/cities";
import { getServiceBySlug } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface HeaderNavLink {
  readonly label: string;
  readonly href: string;
}

export interface HeaderContext {
  readonly navLinks: readonly HeaderNavLink[];
  readonly whatsappUrl: string;
  readonly serviceName?: string;
  readonly cityName?: string;
}

export function resolveHeaderContext(pathname: string | null): HeaderContext {
  const path = pathname ?? "/";

  if (path === "/") {
    return {
      navLinks: [
        { label: "Serviços", href: "#servicos" },
        { label: "Antes e Depois", href: "#antes-e-depois" },
        { label: "Diferenciais", href: "#diferenciais" },
        { label: "Depoimentos", href: "#depoimentos" },
        { label: "Dúvidas Frequentes", href: "#faq" },
      ],
      whatsappUrl: buildWhatsAppUrl(),
    };
  }

  if (path.startsWith("/atendimento/")) {
    const slug = path.slice("/atendimento/".length).split("/")[0] ?? "";
    const city = getCityBySlug(slug);
    const cityName = city ? `${city.name} - ${city.state}` : undefined;

    return {
      navLinks: [
        { label: "Serviços", href: "#servicos" },
        { label: "Antes e Depois", href: "/#antes-e-depois" },
        { label: "Diferenciais", href: "/#diferenciais" },
        { label: "Depoimentos", href: "/#depoimentos" },
        { label: "Dúvidas Frequentes", href: "#faq" },
      ],
      whatsappUrl: buildWhatsAppUrl({ cityName }),
      cityName,
    };
  }

  if (path.startsWith("/servicos/")) {
    const slug = path.slice("/servicos/".length).split("/")[0] ?? "";
    const service = getServiceBySlug(slug);
    const serviceName = service?.name;
    const hasLocalBeforeAfter = Boolean(service?.beforeAfterId);

    return {
      navLinks: [
        { label: "Serviços", href: "/#servicos" },
        {
          label: "Antes e Depois",
          href: hasLocalBeforeAfter ? "#antes-e-depois" : "/#antes-e-depois",
        },
        { label: "Diferenciais", href: "/#diferenciais" },
        { label: "Depoimentos", href: "/#depoimentos" },
        { label: "Dúvidas Frequentes", href: "#faq" },
      ],
      whatsappUrl: buildWhatsAppUrl({ serviceName }),
      serviceName,
    };
  }

  return {
    navLinks: [
      { label: "Serviços", href: "/#servicos" },
      { label: "Antes e Depois", href: "/#antes-e-depois" },
      { label: "Diferenciais", href: "/#diferenciais" },
      { label: "Depoimentos", href: "/#depoimentos" },
      { label: "Dúvidas Frequentes", href: "/#faq" },
    ],
    whatsappUrl: buildWhatsAppUrl(),
  };
}
