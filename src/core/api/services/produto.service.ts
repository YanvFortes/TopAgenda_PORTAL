import { api } from "../../api/axios";
import type { ProdutoDTO } from "../../types/entities/produto";
import type { PagedResultDTO } from "../../types/utils/paged-result";
import type { ProdutoRequestDTO } from "../../types/requests/produto-request";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function listarProdutos(params: { page?: number; pageSize?: number; search?: string }) {
  const { data } = await api.get<PagedResultDTO<ProdutoDTO>>("/Produto/Get", { params });
  return data;
}

export async function obterProduto(id: number) {
  const { data } = await api.get<ProdutoDTO>(`/Produto/GetById/${id}`);
  return data;
}

export async function listarProdutosAtivos() {
  const { data } = await api.get<ProdutoDTO[]>("/Produto/Ativos");
  return data;
}

export async function cadastrarProduto(dto: ProdutoRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/Produto/Cadastrar", dto);
  return data;
}

export async function editarProduto(id: number, dto: ProdutoRequestDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>(`/Produto/Editar/${id}`, dto);
  return data;
}

export async function deletarProduto(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/Produto/Deletar/${id}`);
  return data;
}