export interface FuncionarioServicoConfigDTO {
  servicoId: number
  servicoNome: string

  vinculado: boolean

  percentualComissao: number
  valorFixoComissao?: number | null
  precoPersonalizado?: number | null
}