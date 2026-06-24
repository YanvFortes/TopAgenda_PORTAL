import type { FuncionarioPublicoDTO } from "./funcionario-publico"
import type { ServicoPublicoDTO } from "./servico-publico"

export interface EmpresaPublicoDTO {
  nome: string
  slug: string

  perfil?: {
    logoUrl?: string
    capaUrl?: string
    descricao?: string
    instagram?: string
    whatsApp?: string
    corPrimaria?: string
  }

  funcionarios: FuncionarioPublicoDTO[]
  servicos: ServicoPublicoDTO[]
}