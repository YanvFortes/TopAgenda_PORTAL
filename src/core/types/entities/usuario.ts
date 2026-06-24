export interface UsuarioDTO {
  id: number
  nome: string
  email: string
  cpf: string
  telefone: string
  aspNetUserId: string
  tipoUsuarioId: number
  empresaId: number
  dataCriacao: string
  dataEdicao: string | null
}