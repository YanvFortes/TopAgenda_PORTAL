import { z } from "zod"

export const movimentacaoSchema = z.object({
  tipo: z.union([z.literal(0), z.literal(1)]),
  quantidade: z.coerce
    .number()
    .positive("Quantidade deve ser maior que 0"),
  observacao: z.string().optional()
})

export type MovimentacaoFormData =
  z.infer<typeof movimentacaoSchema>