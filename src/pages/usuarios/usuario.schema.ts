import { z } from "zod"

export const usuarioSchema = z.object({

  empresaId: z.number().optional(),

  nome: z.string().min(1, "Nome obrigatório"),

  email: z
    .string()
    .email("Email inválido"),

  senha: z
    .string()
    .min(6, "Senha mínimo 6 caracteres"),

  cpf: z.string().min(11),

  telefone: z.string().min(8),

  tipoUsuarioId: z.number(),

  nomeEmpresa: z.string().optional(),

  cnpj: z.string().optional(),

  endereco: z.string().optional(),

  cidade: z.string().optional(),

  estado: z.string().optional(),

  cep: z.string().optional(),

  telefoneEmpresa: z.string().optional()

})

export type UsuarioFormData =
  z.infer<typeof usuarioSchema>