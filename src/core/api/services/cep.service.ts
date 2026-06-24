import { api } from "../axios"
import type { CepDTO } from "../../types/utils/cep"

export async function buscarCep(cep: string): Promise<CepDTO | null> {

  const cepLimpo = cep.replace(/\D/g, "")

  if (cepLimpo.length !== 8)
    return null

  try {
    const { data } = await api.get<CepDTO>(`/Cep/${cepLimpo}`)
    return data
  } catch {
    return null
  }

}