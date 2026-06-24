import { z } from "zod"

export const bloqueioSchema = z.object({
  funcionarioId: z.number(),
  motivo: z.string().min(2, "Informe o motivo"),

  recorrente: z.boolean(),
  diaInteiro: z.boolean(),

  diaSemana: z.number().optional(),
  dataInicio: z.string().optional(),
  dataFim: z.string().optional(),

  horaInicio: z.string().optional(),
  horaFim: z.string().optional(),
})

export type BloqueioFormData =
  z.infer<typeof bloqueioSchema>