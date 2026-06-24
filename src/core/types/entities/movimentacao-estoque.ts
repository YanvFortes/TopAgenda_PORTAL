import type { TipoMovimentacao } from "../enums/enums"

export interface MovimentacaoEstoqueDTO {
  id: number
  empresaId: number
  produtoId: number
  tipo: TipoMovimentacao
  quantidade: number
  observacao: string
  dataMovimentacao: string
}