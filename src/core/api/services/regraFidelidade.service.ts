import { api } from "../../api/axios";
import type { RegraFidelidadeDTO } from "../../types/entities/regra-fidelidade";
import type { CriarRegraFidelidadeRequestDTO } from "../../types/requests/regraFidelidade-request";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function obterRegrasPorServico(servicoId: number) {
  const { data } = await api.get<RegraFidelidadeDTO[]>(`/RegraFidelidade/PorServico/${servicoId}`);
  return data;
}

export async function cadastrarRegraFidelidade(dto: CriarRegraFidelidadeRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/RegraFidelidade/Cadastrar", dto);
  return data;
}

export async function editarRegraFidelidade(id: number, dto: RegraFidelidadeDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>(`/RegraFidelidade/Editar/${id}`, dto);
  return data;
}

export async function ativarRegraFidelidade(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/RegraFidelidade/Ativar/${id}`);
  return data;
}

export async function desativarRegraFidelidade(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/RegraFidelidade/Desativar/${id}`);
  return data;
}

export async function deletarRegraFidelidade(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/RegraFidelidade/Deletar/${id}`);
  return data;
}