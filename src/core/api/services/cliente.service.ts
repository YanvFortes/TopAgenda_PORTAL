import { api } from "../../api/axios";
import type { ClienteDTO } from "../../types/entities/cliente";
import type { ClienteRequestDTO } from "../../types/requests/cliente-request";
import type { PagedResultDTO } from "../../types/utils/paged-result";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function listarClientes(params: { page?: number; pageSize?: number; search?: string }) {
  const { data } = await api.get<PagedResultDTO<ClienteDTO>>("/Cliente/Get", { params });
  return data;
}

export async function obterCliente(id: number) {
  const { data } = await api.get<ClienteDTO>(`/Cliente/GetById/${id}`);
  return data;
}

export async function cadastrarCliente(dto: ClienteRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/Cliente/Cadastrar", dto);
  return data;
}

export async function editarCliente(id: number, dto: ClienteRequestDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>(`/Cliente/Editar/${id}`, dto);
  return data;
}

export async function deletarCliente(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/Cliente/Deletar/${id}`);
  return data;
}