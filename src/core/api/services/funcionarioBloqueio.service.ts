import { api } from "../axios"
import type { FuncionarioBloqueioDTO } from "../../types/entities/funcionario-bloqueio";
import type { FuncionarioBloqueioRequestDTO } from "../../types/requests/bloqueio-request";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function listarBloqueios(funcionarioId: number) {
  const { data } = await api.get<FuncionarioBloqueioDTO[]>(`/FuncionarioBloqueio/${funcionarioId}`)
  return data
}

export async function criarBloqueio(dto: FuncionarioBloqueioRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>(`/FuncionarioBloqueio/Criar`, dto)
  return data
}

export async function deletarBloqueio(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/FuncionarioBloqueio/${id}`)
  return data
}