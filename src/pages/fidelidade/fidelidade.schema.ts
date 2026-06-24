import { z } from "zod"

export const fidelidadeClienteSchema = z.object({

  clienteId: z
    .number()
    .min(1, "Cliente inválido"),

  servicoId: z
    .number()
    .min(1, "Serviço inválido"),

})

export type FidelidadeClienteFormData =
  z.infer<typeof fidelidadeClienteSchema>