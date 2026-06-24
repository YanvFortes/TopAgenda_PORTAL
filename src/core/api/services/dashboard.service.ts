import { api } from "../../api/axios";
import type { DashboardResumoDTO } from "../../types/dashboard/dashboard-resumo";
import type { ReceitaPorDiaDTO } from "../../types/dashboard/receita-por-dia";
import type { ReceitaPorFuncionarioDTO } from "../../types/dashboard/receita-por-funcionario";
import type { ServicoRankingDTO } from "../../types/dashboard/servico-ranking";
import type { StatusAgendamentoResumoDTO } from "../../types/dashboard/status-agendamento-resumo";

export async function obterResumo(inicio: string, fim: string) {
  const { data } = await api.get<DashboardResumoDTO>("/Dashboard/Resumo", { params: { inicio, fim } });
  return data;
}

export async function obterReceitaPorDia(inicio: string, fim: string) {
  const { data } = await api.get<ReceitaPorDiaDTO[]>("/Dashboard/ReceitaPorDia", { params: { inicio, fim } });
  return data;
}

export async function obterReceitaPorFuncionario(inicio: string, fim: string) {
  const { data } = await api.get<ReceitaPorFuncionarioDTO[]>("/Dashboard/ReceitaPorFuncionario", { params: { inicio, fim } });
  return data;
}

export async function obterServicosMaisVendidos(inicio: string, fim: string) {
  const { data } = await api.get<ServicoRankingDTO[]>("/Dashboard/ServicosMaisVendidos", { params: { inicio, fim } });
  return data;
}

export async function obterStatusResumo(inicio: string, fim: string) {
  const { data } = await api.get<StatusAgendamentoResumoDTO>("/Dashboard/StatusResumo", { params: { inicio, fim } });
  return data;
}