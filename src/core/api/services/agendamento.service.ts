import { api } from "../../api/axios";
import type { AgendamentoDTO } from "../../types/entities/agendamento";
import type { AgendamentoRequestDTO } from "../../types/requests/agendamento-request";
import type { EmpresaPublicoDTO } from "../../types/public/empresa-publico";
import type { AgendamentoPublicoDTO } from "../../types/public/agendamento-publico";
import type { PagedResultDTO } from "../../types/utils/paged-result";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function obterAgendamentosPublico(slug: string) {
  const { data } = await api.get<EmpresaPublicoDTO>(`/Agendamento/Publico/${slug}`);
  return data;
}

export async function listarAgendamentos(params: { page?: number; pageSize?: number; search?: string }) {
  const { data } = await api.get<PagedResultDTO<AgendamentoDTO>>("/Agendamento/Get", { params });
  return data;
}

export async function obterAgendamento(id: number) {
  const { data } = await api.get<AgendamentoDTO>(`/Agendamento/GetById/${id}`);
  return data;
}

export async function obterAgendaPeriodo(params: { dataInicio: string; dataFim: string; funcionarioId?: number; servicoId?: number }) {
  const { data } = await api.get<AgendamentoDTO[]>("/Agendamento/AgendaPeriodo", { params });
  return data;
}

export async function obterHorariosDisponiveis(slugEmpresa: string, funcionarioId: number, servicoId: number, data: Date) {
  const { data: response } = await api.get<string[]>(
    "/Agendamento/HorariosDisponiveis",
    {
      params: {
        slugEmpresa,
        funcionarioId,
        servicoId,
        data: data.toISOString(),
      }
    }
  )
  return response
}

export async function cadastrarAgendamentosPublico(dto: AgendamentoPublicoDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>(`/Agendamento/Publico`, dto);
  return data;
}

export async function cadastrarAgendamento(dto: AgendamentoRequestDTO) {
  const { data } = await api.post<RetornoDTO<boolean>>("/Agendamento/Cadastrar", dto);
  return data;
}

export async function editarAgendamento(id: number, dto: AgendamentoRequestDTO) {
  const { data } = await api.put<RetornoDTO<boolean>>(`/Agendamento/Editar/${id}`, dto);
  return data;
}

export async function deletarAgendamento(id: number) {
  const { data } = await api.delete<RetornoDTO<boolean>>(`/Agendamento/Deletar/${id}`);
  return data;
}

export async function confirmarAgendamento(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/Agendamento/Confirmar/${id}`);
  return data;
}

export async function cancelarAgendamento(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/Agendamento/Cancelar/${id}`);
  return data;
}

export async function finalizarAgendamento(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/Agendamento/Finalizar/${id}`);
  return data;
}

export async function marcarNaoCompareceu(id: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/Agendamento/NaoCompareceu/${id}`);
  return data;
}

export async function reagendarAgendamento(id: number, novoInicio: string, novoFim: string) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/Agendamento/Reagendar/${id}`, null, {
    params: { novoInicio, novoFim },
  });
  return data;
}