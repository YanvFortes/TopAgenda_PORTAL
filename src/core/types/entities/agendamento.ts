import type { StatusAgendamento } from "../enums/enums"

export interface AgendamentoDTO {
  id: number
  empresaId: number
  funcionarioId: number
  funcionarioNome: string
  servicoId: number
  servicoNome: string
  clienteId: number
  clienteNome: string
  inicio: string
  fim: string
  status: StatusAgendamento
  valorServico: number
  valorComissao: number
  dataCriacao: string
}