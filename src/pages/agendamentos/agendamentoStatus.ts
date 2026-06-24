import { StatusAgendamento } from "../../core/types/enums/enums";

export function statusColor(status: StatusAgendamento) {
  switch (status) {
    case StatusAgendamento.Pendente:
      return "bg-yellow-500";
    case StatusAgendamento.Confirmado:
      return "bg-blue-500";
    case StatusAgendamento.Finalizado:
      return "bg-green-600";
    case StatusAgendamento.Cancelado:
      return "bg-red-500";
    case StatusAgendamento.NaoCompareceu:
      return "bg-gray-500";
    default:
      return "bg-gray-400";
  }
}

export function statusLabel(status: StatusAgendamento) {
  switch (status) {
    case StatusAgendamento.Pendente:
      return "Pendente";
    case StatusAgendamento.Confirmado:
      return "Confirmado";
    case StatusAgendamento.Finalizado:
      return "Finalizado";
    case StatusAgendamento.Cancelado:
      return "Cancelado";
    case StatusAgendamento.NaoCompareceu:
      return "Não compareceu";
    default:
      return "";
  }
}