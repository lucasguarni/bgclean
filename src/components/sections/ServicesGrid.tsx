import Link from "next/link";
import {
  ArrowRight,
  Blinds,
  Droplets,
  HardHat,
  Sofa,
  Sparkles,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/services";

function ServiceIcon({ icon }: { readonly icon: ServiceItem["icon"] }) {
  const props = { className: "h-6 w-6", "aria-hidden": true as const };
  switch (icon) {
    case "sofa":
      return <Sofa {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "hard-hat":
      return <HardHat {...props} />;
    case "droplets":
      return <Droplets {...props} />;
    case "blinds":
      return <Blinds {...props} />;
  }
}

interface ServicesGridProps {
  readonly heading?: string;
  readonly subheading?: string;
}

export function ServicesGrid({
  heading = "Nossos Serviços Especializados",
  subheading = "Protocolos técnicos dedicados para cada superfície, com equipamentos industriais e produtos biodegradáveis registrados na ANVISA.",
}: ServicesGridProps) {
  return (
    <section id="servicos" className="bg-surface-subtle py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-on-surface-muted">{subheading}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const desktopSpan =
              index === 3
                ? "lg:col-span-2 lg:col-start-2"
                : index === 4
                  ? "lg:col-span-2 lg:col-start-4"
                  : "lg:col-span-2";

            return (
              <article
                key={service.slug}
                className={`${desktopSpan} flex h-full flex-col justify-between gap-5 rounded-lg border border-outline-subtle bg-surface p-6 shadow-sm transition-shadow duration-200 hover:shadow-md`}
              >
                <div className="space-y-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-hygiene-cyan-container text-hygiene-cyan-text">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy-authority">
                    {service.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-muted">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="inline-flex min-h-[2.75rem] items-center gap-1.5 text-[0.9375rem] font-semibold text-hygiene-cyan-text hover:underline"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
