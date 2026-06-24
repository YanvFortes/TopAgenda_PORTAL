export interface FuncionarioBloqueioRequestDTO {
  funcionarioId: number
  motivo: string
  recorrente: boolean
  diaInteiro: boolean
  diaSemana?: number
  dataInicio?: string
  dataFim?: string
  horaInicio?: string
  horaFim?: string
}