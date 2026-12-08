import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/services";

interface FaqAccordionProps {
  readonly items: readonly FaqItem[];
  readonly heading?: string;
  readonly subheading?: string;
}

export function FaqAccordion({
  items,
  heading = "Dúvidas Frequentes",
  subheading = "Respostas técnicas diretas sobre nossos processos, produtos, tempo de secagem e cobertura no DDD 17.",
}: FaqAccordionProps) {
  return (
    <section id="faq" className="bg-surface-subtle py-16 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-on-surface-muted">{subheading}</p>
        </div>

        <div className="mt-10 space-y-3">
          {items.map((item, index) => (
            <details
              key={item.question}
              open={index === 0}
              className="group rounded-lg border border-outline-subtle bg-surface p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-navy-authority focus-visible:outline-none">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-hygiene-cyan-text transition-transform duration-150 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-on-surface-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
