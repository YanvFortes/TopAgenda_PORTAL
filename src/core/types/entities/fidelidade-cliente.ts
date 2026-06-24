export interface FidelidadeClienteDTO {
  id: number
  empresaId: number
  clienteId: number
  servicoId: number
  nomeServico: string
  quantidadeAtual: number
  premioDisponivel: boolean
  dataUltimaAtualizacao: string | null
}