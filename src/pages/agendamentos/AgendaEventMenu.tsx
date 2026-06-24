import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  confirmarAgendamento,
  cancelarAgendamento,
  finalizarAgendamento,
  marcarNaoCompareceu,
} from "../../core/api/services/agendamento.service";
import { MoreVertical } from "lucide-react";
import { useState } from "react";

interface Props {
  id: number;
}

export default function AgendamentoEventMenu({ id }: Props) {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  const mutation = useMutation({
    mutationFn: async (action: string) => {
      switch (action) {
        case "confirmar":
          return confirmarAgendamento(id);
        case "cancelar":
          return cancelarAgendamento(id);
        case "finalizar":
          return finalizarAgendamento(id);
        case "faltou":
          return marcarNaoCompareceu(id);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agenda"] });
      setOpen(false);
    },
  });

  return (
    <div className="absolute top-1 right-1">

      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="p-1 rounded hover:bg-black/20"
      >
        <MoreVertical size={14} />
      </button>

      {open && (
        <div className="absolute right-0 mt-1 w-36 bg-gray-800 rounded-lg shadow-lg text-xs z-50">

          <button
            onClick={() => mutation.mutate("confirmar")}
            className="block w-full text-left px-3 py-2 hover:bg-gray-700"
          >
            Confirmar
          </button>

          <button
            onClick={() => mutation.mutate("finalizar")}
            className="block w-full text-left px-3 py-2 hover:bg-gray-700"
          >
            Finalizar
          </button>

          <button
            onClick={() => mutation.mutate("faltou")}
            className="block w-full text-left px-3 py-2 hover:bg-gray-700"
          >
            Não compareceu
          </button>

          <button
            onClick={() => mutation.mutate("cancelar")}
            className="block w-full text-left px-3 py-2 text-red-400 hover:bg-gray-700"
          >
            Cancelar
          </button>

        </div>
      )}
    </div>
  );
}