import Image from "next/image";
import Link from "next/link";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";
import { siteConfig } from "@/config/site";
import { CITIES, FEATURED_CITIES } from "@/data/cities";
import { SERVICES } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <footer className="bg-navy-authority text-on-navy-subtle border-t border-navy-subtle">
      <div className="mx-auto max-w-[80rem] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hygiene-cyan"
            >
              <Image
                src={siteConfig.logo.lightSrc}
                alt={siteConfig.logo.alt}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="h-[4rem] w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-on-navy-subtle/85">
              {siteConfig.description}
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-whatsapp-emerald" aria-hidden="true" />
                <TrackedWhatsAppLink
                  href={whatsappUrl}
                  ctaLocation="footer"
                  unstyled
                  className="font-semibold text-on-navy-authority hover:underline"
                >
                  {siteConfig.phoneDisplay} (WhatsApp)
                </TrackedWhatsAppLink>
              </p>
              <p className="flex items-center gap-2">
                <Instagram className="h-4 w-4 shrink-0 text-hygiene-cyan" aria-hidden="true" />
                <a
                  href={siteConfig.social.instagramUrl}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="font-semibold text-on-navy-authority hover:underline"
                >
                  {siteConfig.social.instagramHandle}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-hygiene-cyan" aria-hidden="true" />
                <span>{siteConfig.openingHours.display}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-hygiene-cyan" aria-hidden="true" />
                <span>
                  {siteConfig.headquartersCity} - {siteConfig.state} (DDD {siteConfig.ddd})
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-base font-bold text-on-navy-authority mb-4">
              Serviços Especializados
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="hover:text-on-navy-authority hover:underline transition-colors"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-5">
            <h2 className="font-display text-base font-bold text-on-navy-authority mb-4">
              Principais Cidades Atendidas (DDD {siteConfig.ddd})
            </h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {FEATURED_CITIES.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/atendimento/${city.slug}`}
                    className="hover:text-on-navy-authority hover:underline transition-colors"
                  >
                    {city.name} - {city.state}
                    {city.isHeadquarters ? " (Sede)" : ""}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-on-navy-subtle/75">
              Cobertura completa em todas as {CITIES.length} cidades da região DDD {siteConfig.ddd}.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-navy-subtle pt-6 text-xs text-on-navy-subtle/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Todos os direitos reservados.
          </p>
          <p>
            Atendimento residencial e comercial em {siteConfig.headquartersCity} e Região (DDD{" "}
            {siteConfig.ddd}).
          </p>
        </div>
      </div>
    </footer>
  );
}
