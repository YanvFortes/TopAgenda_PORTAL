export interface FuncionarioBloqueioDTO {
  id: number
  funcionarioId: number
  motivo: string
  recorrente: boolean
  diaSemana?: number
  dataInicio?: string
  dataFim?: string
  horaInicio: string
  horaFim: string
  ativo: boolean
}