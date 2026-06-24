import { z } from "zod";

export const agendamentoSchema = z.object({
  clienteId: z.number().min(1, "Selecione o cliente"),
  funcionarioId: z.number().min(1, "Selecione o funcionário"),
  servicoId: z.number().min(1, "Selecione o serviço"),
  inicio: z.string(),
  fim: z.string(),
});

export type AgendamentoFormData = z.infer<typeof agendamentoSchema>;