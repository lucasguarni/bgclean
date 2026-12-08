import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  readonly serviceName?: string;
  readonly cityName?: string;
}

export function FloatingWhatsApp({ serviceName, cityName }: FloatingWhatsAppProps) {
  const href = buildWhatsAppUrl({ serviceName, cityName });

  return (
    <aside
      aria-label="Atalho rápido de orçamento via WhatsApp"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-outline-subtle bg-surface/95 p-3 backdrop-blur-sm lg:hidden"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[3rem] w-full items-center justify-center gap-2 rounded-md bg-whatsapp-emerald px-5 py-3 text-[0.9375rem] font-semibold text-on-whatsapp-emerald shadow-md transition-colors hover:bg-whatsapp-emerald-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hygiene-cyan"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span>Orçamento Rápido no WhatsApp</span>
      </a>
    </aside>
  );
}
