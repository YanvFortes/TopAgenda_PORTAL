import { api } from "../../api/axios";
import type { RetornoDTO } from "../../types/utils/retorno";

export async function obterFidelidadePorCliente(clienteId: number) {
  const { data } = await api.get(`/FidelidadeCliente/PorCliente/${clienteId}`);
  return data;
}

export async function registrarServico(clienteId: number, servicoId: number) {
  const { data } = await api.post<RetornoDTO<boolean>>(`/FidelidadeCliente/RegistrarServico/${clienteId}/${servicoId}`);
  return data;
}

export async function consumirPremio(clienteId: number, servicoId: number) {
  const { data } = await api.patch<RetornoDTO<boolean>>(`/FidelidadeCliente/ConsumirPremio/${clienteId}/${servicoId}`);
  return data;
}