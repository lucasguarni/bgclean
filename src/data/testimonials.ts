export interface Testimonial {
  readonly id: string;
  readonly clientName: string;
  readonly location: string;
  readonly serviceName: string;
  readonly rating: 5;
  readonly quote: string;
}

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "damha-marmore",
    clientName: "Fernanda M.",
    location: "Condomínio Damha — São José do Rio Preto",
    serviceName: "Recuperação de Mármore",
    rating: 5,
    quote:
      "Nosso piso de mármore da sala estava completamente fosco e com manchas ácidas. O polimento foi feito sem levantar poeira e o brilho voltou a parecer recém-instalado, sem uso de cera.",
  },
  {
    id: "quinta-golfe-pos-obra",
    clientName: "Ricardo A.",
    location: "Quinta do Golfe — São José do Rio Preto",
    serviceName: "Limpeza Pós-Obra",
    rating: 5,
    quote:
      "Contratamos a limpeza pós-obra antes da mudança e a equipe removeu todos os respingos de tinta e rejunte do porcelanato e das esquadrias pretas sem um único risco. Pontualidade exemplar.",
  },
  {
    id: "georgina-estofados",
    clientName: "Camila S.",
    location: "Georgina Business Park — São José do Rio Preto",
    serviceName: "Higienização de Estofados",
    rating: 5,
    quote:
      "Higienizaram as poltronas da recepção e o sofá de linho da minha casa na Redentora. Secou no mesmo dia, removeu manchas antigas e o cheiro ficou super suave, seguro para nosso cachorro.",
  },
];
