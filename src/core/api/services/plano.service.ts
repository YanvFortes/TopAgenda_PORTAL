import { api } from "../axios"
import type { PlanoDTO } from "../../types/entities/plano"

export async function listarPlanos() {

  const { data } = await api.get<PlanoDTO[]>("/Plano/Get")

  return data

}