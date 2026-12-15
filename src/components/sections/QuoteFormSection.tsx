"use client";

import { useState, useTransition } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { submitQuoteAction, type QuoteFieldName } from "@/actions/submit-quote";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";
import { Button } from "@/components/ui/Button";
import { SERVICE_SLUGS, SERVICES, type ServiceSlug } from "@/data/services";
import { trackQuoteSubmit } from "@/lib/analytics";
import { formatBrazilPhone } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface QuoteFormSectionProps {
  readonly defaultService?: ServiceSlug;
  readonly defaultLocation?: string;
  readonly sourcePath?: string;
  readonly heading?: string;
  readonly subheading?: string;
}

export function QuoteFormSection({
  defaultService = "higienizacao-de-estofados",
  defaultLocation = "",
  sourcePath = "/",
  heading = "Pronto para transformar seu ambiente? Peça seu orçamento sem compromisso.",
  subheading = "Preencha os dados abaixo para receber uma estimativa técnica transparente direto no seu WhatsApp.",
}: QuoteFormSectionProps) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [serviceSlug, setServiceSlug] = useState<ServiceSlug>(defaultService);
  const [location, setLocation] = useState(defaultLocation);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<QuoteFieldName, string>>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [statusType, setStatusType] = useState<"idle" | "error" | "success">("idle");
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const directWhatsAppUrl = buildWhatsAppUrl({
    serviceName: SERVICES.find((s) => s.slug === serviceSlug)?.name,
    cityName: location || undefined,
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setStatusMessage(null);
    setStatusType("idle");

    startTransition(async () => {
      const result = await submitQuoteAction({
        name,
        whatsapp,
        serviceSlug,
        location,
        sourcePath,
      });

      if (!result.success) {
        setFieldErrors(result.fieldErrors);
        setStatusMessage(result.message);
        setStatusType("error");
        return;
      }

      const selectedServiceName =
        SERVICES.find((service) => service.slug === serviceSlug)?.name ?? serviceSlug;
      trackQuoteSubmit({
        serviceSlug,
        serviceName: selectedServiceName,
        sourcePath,
      });

      setStatusMessage(result.message);
      setStatusType("success");
      setWhatsappHref(result.whatsappUrl);
      window.open(result.whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  return (
    <section id="orcamento" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
        <div className="overflow-hidden rounded-xl bg-navy-authority p-6 text-on-navy-authority shadow-md sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <p className="inline-flex rounded-full bg-navy-subtle px-3.5 py-1 text-xs font-semibold text-on-navy-subtle">
                Orçamento Rápido • DDD 17
              </p>
              <h2 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                {heading}
              </h2>
              <p className="text-sm leading-relaxed text-on-navy-subtle/85 sm:text-base">
                {subheading}
              </p>
              <div className="pt-2">
                <TrackedWhatsAppLink
                  href={directWhatsAppUrl}
                  ctaLocation="quote_form_direct"
                  serviceName={SERVICES.find((s) => s.slug === serviceSlug)?.name}
                  cityName={location || undefined}
                  variant="outline-dark"
                  size="md"
                >
                  <MessageCircle className="h-4 w-4 text-whatsapp-emerald" aria-hidden="true" />
                  <span>Preferir falar direto no WhatsApp</span>
                </TrackedWhatsAppLink>
              </div>
            </div>

            <div className="rounded-lg bg-surface p-6 text-on-surface shadow-sm sm:p-8 lg:col-span-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="mb-1.5 block text-xs font-semibold text-navy-authority"
                    >
                      Nome completo
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Ex.: Mariana Oliveira"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "quote-name-error" : undefined}
                      className="w-full rounded-md border border-outline bg-surface px-3.5 py-3 text-sm text-on-surface placeholder:text-on-surface-muted focus:border-hygiene-cyan focus:ring-2 focus:ring-hygiene-cyan"
                    />
                    {fieldErrors.name && (
                      <p
                        id="quote-name-error"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-whatsapp"
                      className="mb-1.5 block text-xs font-semibold text-navy-authority"
                    >
                      WhatsApp (DDD 17)
                    </label>
                    <input
                      id="quote-whatsapp"
                      name="whatsapp"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      value={whatsapp}
                      onChange={(event) => setWhatsapp(formatBrazilPhone(event.target.value))}
                      placeholder="(17) 99999-9999"
                      aria-invalid={Boolean(fieldErrors.whatsapp)}
                      aria-describedby={fieldErrors.whatsapp ? "quote-whatsapp-error" : undefined}
                      className="w-full rounded-md border border-outline bg-surface px-3.5 py-3 text-sm text-on-surface placeholder:text-on-surface-muted focus:border-hygiene-cyan focus:ring-2 focus:ring-hygiene-cyan"
                    />
                    {fieldErrors.whatsapp && (
                      <p
                        id="quote-whatsapp-error"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.whatsapp}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="mb-1.5 block text-xs font-semibold text-navy-authority"
                    >
                      Serviço desejado
                    </label>
                    <select
                      id="quote-service"
                      name="serviceSlug"
                      value={serviceSlug}
                      onChange={(event) => {
                        const matched = SERVICE_SLUGS.find((slug) => slug === event.target.value);
                        if (matched) {
                          setServiceSlug(matched);
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.serviceSlug)}
                      aria-describedby={
                        fieldErrors.serviceSlug ? "quote-service-error" : undefined
                      }
                      className="w-full rounded-md border border-outline bg-surface px-3.5 py-3 text-sm text-on-surface focus:border-hygiene-cyan focus:ring-2 focus:ring-hygiene-cyan"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.slug} value={service.slug}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.serviceSlug && (
                      <p
                        id="quote-service-error"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.serviceSlug}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-location"
                      className="mb-1.5 block text-xs font-semibold text-navy-authority"
                    >
                      Cidade / Bairro
                    </label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      required
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      placeholder="Ex.: Condomínio Damha - Rio Preto"
                      aria-invalid={Boolean(fieldErrors.location)}
                      aria-describedby={fieldErrors.location ? "quote-location-error" : undefined}
                      className="w-full rounded-md border border-outline bg-surface px-3.5 py-3 text-sm text-on-surface placeholder:text-on-surface-muted focus:border-hygiene-cyan focus:ring-2 focus:ring-hygiene-cyan"
                    />
                    {fieldErrors.location && (
                      <p
                        id="quote-location-error"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-error"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{fieldErrors.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div aria-live="polite" className="min-h-[1.5rem]">
                  {statusType === "error" && statusMessage && (
                    <p
                      role="alert"
                      className="flex items-center gap-2 rounded-md border border-error/30 bg-error/10 px-3.5 py-2.5 text-xs font-semibold text-error"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </p>
                  )}

                  {statusType === "success" && statusMessage && whatsappHref && (
                    <div className="space-y-3 rounded-md border border-whatsapp-emerald bg-whatsapp-emerald/10 p-4">
                      <p className="flex items-center gap-2 text-xs font-semibold text-navy-authority">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-whatsapp-emerald"
                          aria-hidden="true"
                        />
                        <span>{statusMessage}</span>
                      </p>
                      <TrackedWhatsAppLink
                        href={whatsappHref}
                        ctaLocation="quote_form_fallback"
                        serviceName={SERVICES.find((s) => s.slug === serviceSlug)?.name}
                        variant="whatsapp"
                        size="md"
                        className="w-full"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Abrir WhatsApp com Orçamento Pronto</span>
                      </TrackedWhatsAppLink>
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="whatsapp"
                  size="lg"
                  disabled={isPending}
                  className="w-full"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      <span>Preparando orçamento...</span>
                    </>
                  ) : (
                    <>
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      <span>Receber Orçamento Agora</span>
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
