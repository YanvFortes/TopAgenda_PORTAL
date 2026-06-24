export interface PlanoDTO {

  id: number
  nome: string
  precoMensal: number

  limiteFuncionarios: number
  limiteServicos: number
  limiteAgendamentosMes: number

  permiteRelatorios: boolean
  permiteWhatsapp: boolean

  ativo: boolean

}