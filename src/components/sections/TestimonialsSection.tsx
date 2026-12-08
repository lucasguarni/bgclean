import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsSection() {
  return (
    <section id="depoimentos" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
            O que nossos clientes em Rio Preto e região dizem
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.id}
              className="flex flex-col justify-between gap-5 rounded-lg border border-outline-subtle bg-surface-subtle p-6 shadow-sm"
            >
              <div className="space-y-4">
                <div
                  role="img"
                  className="flex items-center gap-1 text-star-amber"
                  aria-label={`Avaliação ${testimonial.rating} de 5 estrelas`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-navy-authority">
                  “{testimonial.quote}”
                </p>
              </div>

              <footer className="border-t border-outline-subtle pt-4">
                <p className="font-display text-sm font-bold text-navy-authority">
                  {testimonial.clientName}
                </p>
                <p className="text-xs font-medium text-on-surface-muted">{testimonial.location}</p>
                <p className="mt-1 text-xs font-semibold text-hygiene-cyan-text">
                  {testimonial.serviceName}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
