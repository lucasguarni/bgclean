import { Check, Minus } from "lucide-react";
import type { ServiceComparison } from "@/data/services";

interface ServiceComparisonSectionProps {
  readonly comparison: ServiceComparison;
}

export function ServiceComparisonSection({ comparison }: ServiceComparisonSectionProps) {
  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
        <div className="max-w-3xl space-y-3">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
            {comparison.heading}
          </h2>
          <p className="text-base leading-relaxed text-on-surface-muted">{comparison.intro}</p>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl border border-outline-subtle shadow-sm">
          <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
            <caption className="sr-only">{comparison.heading}</caption>
            <thead>
              <tr className="border-b border-outline-subtle bg-surface-subtle">
                <th
                  scope="col"
                  className="px-5 py-4 font-display text-sm font-bold text-navy-authority"
                >
                  Critério Técnico
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 font-display text-sm font-bold text-navy-authority"
                >
                  {comparison.technicalLabel}
                </th>
                <th
                  scope="col"
                  className="px-5 py-4 font-display text-sm font-bold text-on-surface-muted"
                >
                  {comparison.commonLabel}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-subtle bg-surface">
              {comparison.rows.map((row) => (
                <tr key={row.criterion}>
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-semibold text-navy-authority"
                  >
                    {row.criterion}
                  </th>
                  <td className="px-5 py-4 align-top text-navy-authority">
                    <span className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-hygiene-cyan-text"
                        aria-hidden="true"
                      />
                      <span>{row.technical}</span>
                    </span>
                  </td>
                  <td className="px-5 py-4 align-top text-on-surface-muted">
                    <span className="flex items-start gap-2">
                      <Minus className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{row.common}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
