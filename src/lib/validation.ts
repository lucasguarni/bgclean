import { z } from "zod";
import { SERVICE_SLUGS } from "@/data/services";

export const quoteRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome completo (mínimo 2 caracteres).")
    .max(100, "Nome muito longo."),
  whatsapp: z
    .string()
    .trim()
    .transform((value) => value.replace(/\D/g, ""))
    .refine((digits) => digits.length === 10 || digits.length === 11, {
      message: "Informe um WhatsApp válido com DDD (ex.: (17) 99999-9999).",
    }),
  serviceSlug: z.enum(SERVICE_SLUGS, {
    errorMap: () => ({ message: "Selecione um serviço válido." }),
  }),
  location: z
    .string()
    .trim()
    .min(2, "Informe sua cidade ou bairro.")
    .max(120, "Cidade ou bairro muito longo."),
  sourcePath: z.string().max(200).optional(),
});

export type QuoteRequestInput = z.input<typeof quoteRequestSchema>;
export type QuoteRequestValidated = z.output<typeof quoteRequestSchema>;

export function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 11);
  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}
