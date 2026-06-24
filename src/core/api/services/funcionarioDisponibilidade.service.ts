import { api } from "../../api/axios";
import type { FuncionarioDisponibilidadeDTO } from "../../types/entities/funcionario-disponibilidade";
import type { FuncionarioDisponibilidadeRequestDTO } from "../../types/requests/disponibilidade-request";
import type { DisponibilidadeSemanaRequestDTO } from "../../types/requests/disponibilidadeSemana-request";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function obterDisponibilidadePorFuncionario(funcionarioId: number) {
  const { data } = await api.get<FuncionarioDisponibilidadeDTO[]>(`/FuncionarioDisponibilidade/PorFuncionario/${funcionarioId}`);
  return data;
}

export async function criarDisponibilidade(dto: FuncionarioDisponibilidadeRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/FuncionarioDisponibilidade/Cadastrar", dto);
  return data;
}

export async function salvarDisponibilidadeSemana(dto: DisponibilidadeSemanaRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/FuncionarioDisponibilidade/SalvarSemana", dto)
  return data
}

export async function deletarDisponibilidade(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/FuncionarioDisponibilidade/Deletar/${id}`);
  return data;
}