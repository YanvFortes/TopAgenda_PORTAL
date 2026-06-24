import { api } from "../../api/axios";
import type { FuncionarioCriarRequestDTO, FuncionarioEditarRequestDTO } from "../../types/requests/funcionario-request";
import type { FuncionarioDTO } from "../../types/entities/funcionario";
import type { PagedResultDTO } from "../../types/utils/paged-result";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function listarFuncionarios(params: { page?: number; pageSize?: number; search?: string }) {
  const { data } = await api.get<PagedResultDTO<FuncionarioDTO>>("/Funcionario/Get", { params });
  return data;
}

export async function obterFuncionario(id: number) {
  const { data } = await api.get<FuncionarioDTO>(`/Funcionario/GetById/${id}`);
  return data;
}

export async function listarFuncionariosAtivos() {
  const { data } = await api.get<FuncionarioDTO[]>("/Funcionario/Ativos");
  return data;
}

export async function cadastrarFuncionario(dto: FuncionarioCriarRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/Funcionario/Cadastrar", dto);
  return data;
}

export async function editarFuncionario(id: number, dto: FuncionarioEditarRequestDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>(`/Funcionario/Editar/${id}`, dto);
  return data;
}

export async function deletarFuncionario(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/Funcionario/Deletar/${id}`);
  return data;
}

export async function ativarFuncionario(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/Funcionario/Ativar/${id}`);
  return data;
}

export async function desativarFuncionario(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/Funcionario/Desativar/${id}`);
  return data;
}