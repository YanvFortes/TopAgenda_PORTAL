import { api } from "../axios"
import type { AssinaturaDTO } from "../../types/entities/assinatura"

export async function obterAssinatura() {

  const { data } = await api.get<AssinaturaDTO>(
    "/Assinatura/Get"
  )

  return data
}

export async function statusAssinatura() {

  const { data } = await api.get<boolean>(
    "/Assinatura/Status"
  )

  return data
}

export async function trocarPlano(planoId: number) {

  const { data } = await api.post<boolean>(
    `/Assinatura/TrocarPlano/${planoId}`
  )

  return data
}

export async function verificarTrial() {

  const { data } = await api.get<number>(
    "/Assinatura/VerificarTrial"
  )

  return data

}