import { api } from "../../api/axios";
import type { FuncionarioServicoDTO } from "../../types/entities/funcionario-servico";
import type { RetornoDTO } from "../../types/utils/retorno";
import type { FuncionarioServicoConfigDTO } from "../../types/utils/funcionario-servico-config"

export async function obterConfiguracaoFuncionario(funcionarioId: number) {
  const { data } = await api.get<FuncionarioServicoConfigDTO[]>(`/FuncionarioServico/Configuracao/${funcionarioId}`)
  return data
}

export async function atualizarServicoFuncionario(dto: FuncionarioServicoDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>("/FuncionarioServico/Editar", dto)
  return data
}

export async function obterServicosPorFuncionario(funcionarioId: number) {
  const { data } = await api.get<FuncionarioServicoDTO[]>(`/FuncionarioServico/PorFuncionario/${funcionarioId}`);
  return data;
}

export async function vincularServicoFuncionario(dto: FuncionarioServicoDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/FuncionarioServico/Vincular", dto);
  return data;
}

export async function removerServicoFuncionario(funcionarioId: number, servicoId: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/FuncionarioServico/Remover/${funcionarioId}/${servicoId}`);
  return data;
}