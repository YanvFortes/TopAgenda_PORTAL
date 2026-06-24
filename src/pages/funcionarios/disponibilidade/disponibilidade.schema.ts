import { z } from "zod"

export const disponibilidadeSchema = z.object({
  funcionarioId: z.number(),

  dias: z.array(
    z.object({
      diaSemana: z.number(),
      horaInicio: z.string().optional(),
      horaFim: z.string().optional(),
    })
  )
})

export type DisponibilidadeFormData =
  z.infer<typeof disponibilidadeSchema>