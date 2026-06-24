import { api } from "../../api/axios";
import type { MovimentacaoEstoqueDTO } from "../../types/entities/movimentacao-estoque";
import type { MovimentacaoEstoqueRequestDTO } from "../../types/requests/movimentacao-request";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function obterMovimentacoesPorProduto(produtoId: number) {
  const { data } = await api.get<MovimentacaoEstoqueDTO[]>(`/MovimentacaoEstoque/PorProduto/${produtoId}`);
  return data;
}

export async function registrarMovimentacao(dto: MovimentacaoEstoqueRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/MovimentacaoEstoque/Registrar", dto);
  return data;
}