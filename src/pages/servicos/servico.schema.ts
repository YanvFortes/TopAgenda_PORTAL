import { z } from "zod";

export const servicoSchema = z.object({
  nome: z.string().min(3, "Mínimo 3 caracteres"),

  preco: z.coerce
    .number()
    .positive("Preço deve ser maior que 0"),

  duracaoMinutos: z.coerce
    .number()
    .int("Deve ser inteiro")
    .positive("Deve ser maior que 0"),

  ativo: z.boolean().default(true),

  funcionarios: z.array(
    z.object({
      funcionarioId: z.number(),

      percentualComissao: z.coerce
        .number()
        .min(0, "Mínimo 0%")
        .max(100, "Máximo 100%"),

      valorFixoComissao: z.coerce
        .number()
        .nullable()
        .optional(),

      precoPersonalizado: z.coerce
        .number()
        .positive("Preço deve ser maior que 0")
        .nullable()
        .optional(),
    })
  ).optional().default([]),
});

export type ServicoFormData = z.infer<typeof servicoSchema>;