import type { CartaoDTO } from "../utils/cartao"

export interface CriarAssinaturaRequestDTO {
  planoId: number
  cartao: CartaoDTO
}