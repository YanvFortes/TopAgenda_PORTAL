export interface RegisterRequestDTO {
  // Empresa
  nomeEmpresa: string
  cnpj: string
  telefoneEmpresa: string
  endereco: string
  cidade: string
  estado: string
  cep: string

  // Usuário
  nome: string
  email: string
  senha: string
  telefone: string
  cpf: string
}