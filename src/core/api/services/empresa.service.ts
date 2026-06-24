import { api } from "../axios"

import type { EmpresaDTO } from "../../types/entities/empresa"
import type { RetornoDTO } from "../../types/utils/retorno"

export async function obterEmpresa() {
  const { data } = await api.get<EmpresaDTO>(
    "/Empresa/ObterEmpresa"
  )

  return data
}

export async function listarEmpresas(
  page: number,
  pageSize: number,
  search?: string
) {

  const { data } = await api.get("/Empresa/Get", {
    params: {
      page,
      pageSize,
      search
    }
  })

  return data
}

export async function editarEmpresa(dto: EmpresaDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>("/Empresa/Editar", dto)
  return data
}