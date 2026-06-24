import { api } from "../axios"
import type { CriarAssinaturaRequestDTO } from "../../types/requests/assinatura-request"
import type { CartaoDTO } from "../../types/utils/cartao"
import type { RetornoDTO } from "../../types/utils/retorno"

export async function assinarPlano(dto: CriarAssinaturaRequestDTO) {

  const { data } = await api.post<RetornoDTO<boolean>>(
    "/pagamentos/Assinar",
    dto
  )

  return data
}

export async function trocarPlano(planoId: number) {

  const { data } = await api.post<RetornoDTO<boolean>>(
    "/pagamentos/TrocarPlano",
    planoId
  )

  return data
}

export async function atualizarCartao(cartao: CartaoDTO) {

  const { data } = await api.post<RetornoDTO<boolean>>(
    "/pagamentos/AtualizarCartao",
    cartao
  )

  return data
}