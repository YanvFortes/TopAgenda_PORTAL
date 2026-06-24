import type { TipoMovimentacao } from "../enums/enums"

export interface MovimentacaoEstoqueRequestDTO {
  produtoId: number
  tipo: TipoMovimentacao
  quantidade: number
  observacao: string
}