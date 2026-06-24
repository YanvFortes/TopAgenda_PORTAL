import { api } from "../../api/axios";
import type { UsuarioDTO } from "../../types/entities/usuario";
import type { UsuarioCriarRequestDTO } from "../../types/requests/criar-usuario-request";
import type { UsuarioEditarRequestDTO } from "../../types/requests/editar-usuario-request";
import type { PagedResultDTO } from "../../types/utils/paged-result";


export async function listarUsuarios(params: {
  page?: number;
  pageSize?: number;
  search?: string;
}) {
  const { data } = await api.get<PagedResultDTO<UsuarioDTO>>("/Usuarios/Get", { params });
  return data;
}

export async function obterUsuario(id: number) {
  const { data } = await api.get<UsuarioDTO>(`/Usuarios/GetById/${id}`);
  return data;
}

export async function cadastrarUsuario(dto: UsuarioCriarRequestDTO) {
  const { data } = await api.post<UsuarioDTO>("/Usuarios/Cadastrar", dto);
  return data;
}

export async function editarUsuario(id: number, dto: UsuarioEditarRequestDTO) {
  const { data } = await api.put<UsuarioDTO>(`/Usuarios/Editar/${id}`, dto);
  return data;
}

export async function deletarUsuario(id: number) {
  await api.delete(`/Usuarios/Deletar/${id}`);
}