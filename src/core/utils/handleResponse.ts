import { toastSuccess, toastError } from "./toast";
import type { RetornoDTO } from "../types/utils/retorno";

export function handleResponse<T>(response: RetornoDTO<T>) {
  if (response.sucesso) {
    toastSuccess(response.mensagem || "Operação realizada com sucesso");
    return true;
  }

  toastError(response.mensagem || "Erro na operação");
  return false;
}