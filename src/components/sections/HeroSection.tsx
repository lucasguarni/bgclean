import Image from "next/image";
import { CheckCircle2, MessageCircle, ShieldCheck, Wind } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";
import { ActionLink } from "@/components/ui/Button";

export function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section className="bg-surface py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-[80rem] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6 space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-hygiene-cyan-container px-4 py-1.5 text-xs font-semibold text-on-hygiene-cyan-container">
            <span className="h-2 w-2 rounded-full bg-hygiene-cyan" aria-hidden="true" />
            Atendimento Residencial e Comercial • Rio Preto e Região
          </p>

          <h1 className="font-display text-[2rem] font-extrabold leading-[1.15] tracking-tight text-navy-authority sm:text-[2.75rem] lg:text-[3rem]">
            Higienização de Estofados, Recuperação de Mármore e Limpeza Pós-Obra em São José do Rio
            Preto
          </h1>

          <p className="max-w-prose text-base leading-relaxed text-on-surface-muted sm:text-lg">
            A <strong className="font-semibold text-navy-authority">{siteConfig.name}</strong>{" "}
            executa limpeza técnica, higienização profunda e restauração de superfícies com
            extratoras industriais e produtos registrados na ANVISA em São José do Rio Preto, Bady
            Bassitt, Mirassol, Cedral, Catanduva, Votuporanga e Olímpia (DDD {siteConfig.ddd}).
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <TrackedWhatsAppLink href={whatsappUrl} ctaLocation="hero" variant="whatsapp" size="lg">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Orçamento Rápido no WhatsApp</span>
            </TrackedWhatsAppLink>
            <ActionLink href="/#servicos" variant="secondary" size="lg">
              <span>Conhecer Serviços</span>
            </ActionLink>
          </div>

          <ul
            aria-label="Selos de garantia técnica"
            className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3"
          >
            <li className="flex items-center gap-2 text-sm font-medium text-navy-authority">
              <ShieldCheck className="h-5 w-5 shrink-0 text-hygiene-cyan" aria-hidden="true" />
              <span>Produtos Biodegradáveis</span>
            </li>
            <li className="flex items-center gap-2 text-sm font-medium text-navy-authority">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-hygiene-cyan" aria-hidden="true" />
              <span>Equipamentos Industriais</span>
            </li>
            <li className="flex items-center gap-2 text-sm font-medium text-navy-authority">
              <Wind className="h-5 w-5 shrink-0 text-hygiene-cyan" aria-hidden="true" />
              <span>Secagem Rápida</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-xl border border-outline-subtle bg-surface-subtle shadow-sm">
            <Image
              src="/images/hero-limpeza-tecnica-sao-jose-do-rio-preto.webp"
              alt="Sala de estar iluminada com sofá higienizado, piso de mármore polido e vidros cristalinos em São José do Rio Preto"
              width={1200}
              height={896}
              priority
              fetchPriority="high"
              sizes="(max-width: 64rem) 100vw, 37.5rem"
              className="h-auto w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
