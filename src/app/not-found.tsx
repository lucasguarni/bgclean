import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ActionLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[80rem] px-4 py-20 sm:px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-hygiene-cyan-text">
        Erro 404
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-navy-authority sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-on-surface-muted">
        O endereço solicitado não existe ou foi movido. Explore nossos serviços especializados de
        limpeza técnica em São José do Rio Preto e região (DDD 17).
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ActionLink href="/" variant="whatsapp" size="lg">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar à Página Inicial</span>
        </ActionLink>
      </div>
      <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
        {SERVICES.map((service) => (
          <Link
            key={service.slug}
            href={`/servicos/${service.slug}`}
            className="rounded-lg border border-outline-subtle bg-surface-subtle px-4 py-3 text-left text-sm font-semibold text-navy-authority hover:border-hygiene-cyan transition-colors"
          >
            {service.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
