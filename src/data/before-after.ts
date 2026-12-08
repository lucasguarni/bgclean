import type { ImageAsset, ServiceSlug } from "@/data/services";

export interface BeforeAfterComparison {
  readonly id: string;
  readonly title: string;
  readonly serviceSlug: ServiceSlug;
  readonly location: string;
  readonly technicalNote: string;
  readonly beforeImage: ImageAsset;
  readonly afterImage: ImageAsset;
}

export const BEFORE_AFTER_CASES: readonly BeforeAfterComparison[] = [
  {
    id: "marmore-polimento",
    title: "Recuperação e Polimento de Mármore, Granito e Pisos",
    serviceSlug: "recuperacao-de-marmore",
    location: "Condomínio Damha — São José do Rio Preto",
    technicalNote:
      "Limpeza técnica, lapidação diamantada refrigerada a água (sem poeira) e cristalização mineral em mármore, granito, pisos e pedras naturais.",
    beforeImage: {
      src: "/images/antes-polimento-marmore-sao-jose-do-rio-preto.webp",
      alt: "Piso de mármore opaco e riscado antes do polimento técnico em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    afterImage: {
      src: "/images/depois-polimento-marmore-sao-jose-do-rio-preto.webp",
      alt: "Piso de mármore com brilho espelhado após polimento e cristalização em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "estofado-sofa",
    title: "Remoção de Manchas em Estofado",
    serviceSlug: "higienizacao-de-estofados",
    location: "Quinta do Golfe — São José do Rio Preto",
    technicalNote:
      "Flotação enzimática biodegradável e extração a vácuo industrial com secagem rápida entre 4 e 8 horas.",
    beforeImage: {
      src: "/images/antes-higienizacao-sofa-sao-jose-do-rio-preto.webp",
      alt: "Sofá de tecido claro com mancha de café antes da higienização em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    afterImage: {
      src: "/images/depois-higienizacao-sofa-sao-jose-do-rio-preto.webp",
      alt: "Sofá de tecido claro totalmente higienizado e sem manchas em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
  },
  {
    id: "box-banheiro",
    title: "Restauração de Vidro de Box Calcificado",
    serviceSlug: "limpeza-box-banheiro",
    location: "Vila Imperial — São José do Rio Preto",
    technicalNote:
      "Desincrustação mineral controlada de calcário e resíduos de sabão devolvendo transparência cristalina ao vidro temperado.",
    beforeImage: {
      src: "/images/antes-recuperacao-box-banheiro-sao-jose-do-rio-preto.webp",
      alt: "Vidro de box de banheiro com manchas brancas de calcário e sabão antes da recuperação em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
    afterImage: {
      src: "/images/depois-recuperacao-box-banheiro-sao-jose-do-rio-preto.webp",
      alt: "Vidro de box de banheiro cristalino e transparente após remoção de calcário em São José do Rio Preto",
      width: 1200,
      height: 896,
    },
  },
];

export function getBeforeAfterById(id: string): BeforeAfterComparison | undefined {
  return BEFORE_AFTER_CASES.find((item) => item.id === id);
}
