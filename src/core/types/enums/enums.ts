export const TipoMovimentacao = {
  Entrada: 0,
  Saida: 1
} as const

export type TipoMovimentacao =
  typeof TipoMovimentacao[keyof typeof TipoMovimentacao]


export const StatusAgendamento = {
  Pendente: 1,
  Confirmado: 2,
  Cancelado: 3,
  Finalizado: 4,
  NaoCompareceu: 5
} as const

export type StatusAgendamento =
  typeof StatusAgendamento[keyof typeof StatusAgendamento]