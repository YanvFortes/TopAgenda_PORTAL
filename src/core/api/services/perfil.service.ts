import { api } from "../axios"

import type { PerfilDTO } from "../../types/entities/perfil"

export async function obterPerfil() {
  const { data } = await api.get<PerfilDTO>(
    "/Perfil/Get"
  )

  return data
}


export async function salvarPerfil(data: any) {

  const form = new FormData()

  if (data.descricao)
    form.append("descricao", data.descricao)

  if (data.instagram)
    form.append("instagram", data.instagram)

  if (data.whatsApp)
    form.append("whatsApp", data.whatsApp)

  if (data.corPrimaria)
    form.append("corPrimaria", data.corPrimaria)

  if (data.logoFile)
    form.append("logoFile", data.logoFile)

  if (data.capaFile)
    form.append("capaFile", data.capaFile)

  const { data: response } = await api.post(
    "/Perfil/Salvar",
    form,
    {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    }
  )

  return response
}