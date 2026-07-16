import { z } from "zod";

export const reservaSchema = z.object({
  name: z.string().min(2, "Nome muito curto."),
  email: z.email("Email inválido."),
  city: z.string().min(2, "Cidade obrigatória."),
  state: z
    .string()
    .length(2, "UF tem 2 letras.")
    .transform((v) => v.toUpperCase()),
});

export type ReservaInput = z.infer<typeof reservaSchema>;
