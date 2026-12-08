"use client";

import { useState } from "react";
import Image from "next/image";
import { Instagram, MoveHorizontal } from "lucide-react";
import { siteConfig } from "@/config/site";
import type { BeforeAfterComparison } from "@/data/before-after";

interface BeforeAfterCardProps {
  readonly item: BeforeAfterComparison;
}

function BeforeAfterCard({ item }: BeforeAfterCardProps) {
  const [position, setPosition] = useState(50);

  return (
    <article className="flex flex-col overflow-hidden rounded-lg border border-outline-subtle bg-surface shadow-sm">
      <div className="relative aspect-[1200/896] w-full select-none overflow-hidden bg-surface-container">
        <Image
          src={item.afterImage.src}
          alt={item.afterImage.alt}
          width={item.afterImage.width}
          height={item.afterImage.height}
          sizes="(max-width: 48rem) 100vw, 25rem"
          className="h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={item.beforeImage.src}
            alt={item.beforeImage.alt}
            width={item.beforeImage.width}
            height={item.beforeImage.height}
            sizes="(max-width: 48rem) 100vw, 25rem"
            className="h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-navy-authority/85 px-3 py-1 text-xs font-semibold text-on-navy-authority">
          Antes
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-whatsapp-emerald px-3 py-1 text-xs font-semibold text-on-whatsapp-emerald">
          Depois
        </span>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-surface shadow"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-outline bg-surface text-navy-authority shadow-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label={`Comparar Antes e Depois de ${item.title}`}
          aria-valuemin={5}
          aria-valuemax={95}
          aria-valuenow={position}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="text-xs font-semibold text-hygiene-cyan-text">{item.location}</p>
        <h3 className="font-display text-lg font-bold text-navy-authority">{item.title}</h3>
        <p className="text-sm leading-relaxed text-on-surface-muted">{item.technicalNote}</p>
      </div>
    </article>
  );
}

interface BeforeAfterShowcaseProps {
  readonly items: readonly BeforeAfterComparison[];
  readonly heading?: string;
  readonly subheading?: string;
}

export function BeforeAfterShowcase({
  items,
  heading = "Resultados Reais que Transformam",
  subheading = "Arraste o controle deslizante ou use as setas do teclado para comparar o estado original com o acabamento após nosso protocolo técnico.",
}: BeforeAfterShowcaseProps) {
  const gridClass =
    items.length === 1
      ? "mx-auto max-w-2xl"
      : "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="antes-e-depois" className="bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-on-surface-muted">{subheading}</p>
        </div>

        <div className={`mt-12 ${gridClass}`}>
          {items.map((item) => (
            <BeforeAfterCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={siteConfig.social.instagramUrl}
            target="_blank"
            rel="me noopener noreferrer"
            className="inline-flex min-h-[2.75rem] items-center justify-center gap-2 rounded-md border border-outline-subtle bg-surface-subtle px-5 py-2.5 text-sm font-semibold text-navy-authority transition-colors hover:border-hygiene-cyan hover:text-hygiene-cyan-text"
          >
            <Instagram className="h-4 w-4 text-hygiene-cyan-text" aria-hidden="true" />
            <span>Veja mais resultados reais em {siteConfig.social.instagramHandle}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
