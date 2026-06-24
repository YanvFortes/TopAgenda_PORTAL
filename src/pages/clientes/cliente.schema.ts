import { z } from "zod"

export const clienteSchema = z.object({

  nome: z
    .string()
    .min(2, "Nome obrigatório"),

  telefone: z
    .string()
    .min(10, "Telefone inválido"),

  email: z
    .email("Email inválido")
    .optional()
    .or(z.literal(""))

})

export type ClienteFormData = z.infer<typeof clienteSchema>