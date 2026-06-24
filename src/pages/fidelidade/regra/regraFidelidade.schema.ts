import { z } from "zod"

export const regraFidelidadeSchema = z.object({

  servicoId: z.number(),

  quantidadeNecessaria:
    z.number()
    .min(1, "Quantidade deve ser maior que 0")

})

export type RegraFidelidadeFormData =
  z.infer<typeof regraFidelidadeSchema>