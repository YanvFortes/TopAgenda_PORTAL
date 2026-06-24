export interface AssinaturaDTO {

  id: number
  empresaId: number
  planoId: number

  dataInicio: string
  dataFim?: string

  proximaCobranca: string

  status: number

  subscriptionId?: string
  customerId?: string

}