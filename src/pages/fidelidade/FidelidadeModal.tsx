import { useQuery, useMutation } from "@tanstack/react-query"
import {
  obterFidelidadePorCliente,
  consumirPremio
} from "../../core/api/services/fidelidadeCliente.service"

import FidelidadeClienteCard from "../fidelidade/FidelidadeCard"

import type { FidelidadeClienteDTO }
from "../../core/types/entities/fidelidade-cliente"

interface Props {
  clienteId: number
  onClose: () => void
}

export default function FidelidadeClienteModal({ clienteId, onClose }: Props) {

  const { data } = useQuery<FidelidadeClienteDTO[]>({

    queryKey: ["fidelidade", clienteId],

    queryFn: () => obterFidelidadePorCliente(clienteId)

  })

  const consumir = useMutation({

    mutationFn: ({
      clienteId,
      servicoId
    }: {
      clienteId: number
      servicoId: number
    }) => consumirPremio(clienteId, servicoId)

  })

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 forced-0">

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-2xl w-full max-w-lg p-6 space-y-6">

        <div className="flex justify-between items-center">

          <h2 className="text-xl font-bold">
            Fidelidade do cliente
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800"
          >
            ✕
          </button>

        </div>

        <div className="space-y-4 max-h-[400px] overflow-auto">

          {data?.length === 0 && (
            <p className="text-sm text-gray-500">
              Este cliente ainda não possui fidelidade.
            </p>
          )}

          {data?.map((f) => (

            <FidelidadeClienteCard
              key={f.id}
              fidelidade={f}
              regraQuantidade={10}
              onConsumir={() =>
                consumir.mutate({
                  clienteId,
                  servicoId: f.servicoId
                })
              }
            />

          ))}

        </div>

      </div>

    </div>

  )
}