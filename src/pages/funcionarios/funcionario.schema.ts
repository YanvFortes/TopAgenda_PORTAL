import { z } from "zod";

export const funcionarioSchema = z.object({
  nome: z.string().min(3, "Mínimo 3 caracteres"),
  funcao: z.string().min(2, "Informe a função"),
});

export type FuncionarioFormData = z.infer<typeof funcionarioSchema>;