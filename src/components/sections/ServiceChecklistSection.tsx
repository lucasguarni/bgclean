import { Building2, CheckCircle2 } from "lucide-react";
import type { ServiceDetailedChecklist, ServiceIdealProfiles } from "@/data/services";

interface ServiceChecklistSectionProps {
  readonly checklist: ServiceDetailedChecklist;
  readonly idealProfiles: ServiceIdealProfiles;
}

export function ServiceChecklistSection({
  checklist,
  idealProfiles,
}: ServiceChecklistSectionProps) {
  return (
    <section className="bg-surface-subtle py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] space-y-14 px-4 sm:px-6">
        <div>
          <div className="max-w-3xl space-y-3">
            <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
              {checklist.heading}
            </h2>
            <p className="text-base leading-relaxed text-on-surface-muted">{checklist.intro}</p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {checklist.groups.map((group) => (
              <article
                key={group.title}
                className="flex flex-col gap-4 rounded-xl border border-outline-subtle bg-surface p-6 shadow-sm"
              >
                <h3 className="font-display text-lg font-bold text-navy-authority">
                  {group.title}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-on-surface-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-hygiene-cyan"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-navy-authority sm:text-3xl">
            {idealProfiles.heading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {idealProfiles.items.map((profile) => (
              <article
                key={profile.title}
                className="flex flex-col gap-3 rounded-xl border border-outline-subtle bg-surface p-6 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-hygiene-cyan-container text-hygiene-cyan-text">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-bold text-navy-authority">
                    {profile.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-on-surface-muted">
                  {profile.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
