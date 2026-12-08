import { FileCheck2, Shield, Sparkles, Wrench } from "lucide-react";
import { siteConfig } from "@/config/site";

const DIFFERENTIALS = [
  {
    icon: Wrench,
    title: "Equipamentos Industriais",
    description:
      "Extratoras de alta sucção, aspiradores de filtragem fina e politrizes refrigeradas a água para acabamento técnico sem poeira.",
  },
  {
    icon: Shield,
    title: "Produtos Seguros (ANVISA)",
    description:
      "Formulações biodegradáveis e hipoalergênicas registradas na ANVISA, seguras para crianças, pessoas alérgicas e animais de estimação.",
  },
  {
    icon: Sparkles,
    title: "Proteção de Mobiliário",
    description:
      "Isolamento cuidadoso de rodapés, móveis planejados, metais e pisos adjacentes antes de iniciar qualquer restauração ou limpeza.",
  },
  {
    icon: FileCheck2,
    title: "Orçamento Transparente",
    description:
      "Avaliação clara via WhatsApp ou visita técnica, com escopo detalhado e valor fechado antes do agendamento, sem taxas ocultas.",
  },
] as const;

export function DifferentialsBar() {
  return (
    <section id="diferenciais" className="bg-surface-subtle py-16 lg:py-20">
      <div className="mx-auto max-w-[80rem] px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-navy-authority sm:text-4xl">
            Por que escolher a {siteConfig.name}?
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {DIFFERENTIALS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex flex-col gap-3 rounded-lg border border-outline-subtle bg-surface p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-hygiene-cyan-container text-hygiene-cyan-text">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-authority">{item.title}</h3>
                <p className="text-sm leading-relaxed text-on-surface-muted">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
