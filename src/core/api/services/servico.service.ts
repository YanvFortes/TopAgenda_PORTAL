import { api } from "../../api/axios";
import type { ServicoDTO } from "../../types/entities/servico";
import type { ServicoRequestDTO } from "../../types/requests/servico-request";
import type { PagedResultDTO } from "../../types/utils/paged-result";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function listarServicos(params: { page?: number; pageSize?: number; search?: string }) {
  const { data } = await api.get<PagedResultDTO<ServicoDTO>>("/Servico/Get", { params });
  return data;
}

export async function obterServico(id: number) {
  const { data } = await api.get<ServicoDTO>(`/Servico/GetById/${id}`);
  return data;
}

export async function cadastrarServico(dto: ServicoRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/Servico/Cadastrar", dto);
  return data;
}

export async function editarServico(id: number, dto: ServicoRequestDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>(`/Servico/Editar/${id}`, dto);
  return data;
}

export async function deletarServico(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/Servico/Deletar/${id}`);
  return data;
}