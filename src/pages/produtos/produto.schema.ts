import { z } from "zod";

export const produtoSchema = z.object({

  nome: z
    .string()
    .min(3, "Mínimo 3 caracteres"),

  codigoInterno: z
    .string()
    .min(1, "Informe um código interno"),

  custo: z.coerce
    .number()
    .min(0, "Custo não pode ser negativo"),
})

export type ProdutoFormData = z.infer<typeof produtoSchema>