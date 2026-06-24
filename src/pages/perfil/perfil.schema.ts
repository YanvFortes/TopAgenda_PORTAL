import { z } from "zod"

export const perfilSchema = z.object({
  descricao: z.string().optional(),
  instagram: z.string().optional(),
  whatsApp: z.string().optional(),
  corPrimaria: z.string().optional(),

  logoFile: z.any().optional(),
  capaFile: z.any().optional()
})

export type PerfilFormData = z.infer<typeof perfilSchema>