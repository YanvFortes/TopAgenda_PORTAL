import { z } from "zod"

export const empresaSchema = z.object({

  nome: z
    .string()
    .min(2, "Nome obrigatório"),

  cnpj: z
    .string()
    .optional()
    .or(z.literal("")),

  telefone: z
    .string()
    .min(10, "Telefone inválido"),

  endereco: z
    .string()
    .optional()
    .or(z.literal("")),

  cidade: z
    .string()
    .optional()
    .or(z.literal("")),

  estado: z
    .string()
    .optional()
    .or(z.literal("")),

  cep: z
    .string()
    .optional()
    .or(z.literal("")),

})

export type EmpresaFormData = z.infer<typeof empresaSchema>