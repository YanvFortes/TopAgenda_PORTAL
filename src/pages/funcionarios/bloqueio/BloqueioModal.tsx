import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { Trash2, Plus } from "lucide-react"
import { toast } from "react-hot-toast"

import BloqueioForm from "./BloqueioForm"
import { listarBloqueios, deletarBloqueio } from "../../../core/api/services/funcionarioBloqueio.service"

interface Props {
  funcionarioId: number
  onClose: () => void
}

const DIAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"]

export default function BloqueioModal({ funcionarioId, onClose }: Props) {

  const queryClient = useQueryClient()
  const [adicionando, setAdicionando] = useState(false)

  const { data: bloqueios = [], isLoading } = useQuery({
    queryKey: ["bloqueios", funcionarioId],
    queryFn: () => listarBloqueios(funcionarioId),
  })

  const deleteMutation = useMutation({
    mutationFn: deletarBloqueio,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bloqueios", funcionarioId] })
      toast.success("Bloqueio removido!")
    },
  })

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-xl font-bold text-gray-800 dark:text-zinc-200">
            Bloqueios
          </h2>

          <button
            onClick={() => setAdicionando((v) => !v)}
            className="flex items-center gap-1 text-sm bg-[#C89B3C] hover:bg-[#B88A2F] text-white px-3 py-1.5 rounded-lg transition"
          >
            <Plus size={15} />
            {adicionando ? "Cancelar" : "Novo"}
          </button>

        </div>

        {/* FORMULÁRIO */}

        {adicionando && (

          <div className="mb-6 border border-gray-200 dark:border-zinc-700 rounded-xl p-4">

            <BloqueioForm
              funcionarioId={funcionarioId}
              onSuccess={() => setAdicionando(false)}
            />

          </div>

        )}

        {/* LISTAGEM */}

        {isLoading && (
          <p className="text-sm text-gray-500 dark:text-zinc-400 text-center py-4">
            Carregando...
          </p>
        )}

        {!isLoading && bloqueios.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-zinc-400 text-center py-4">
            Nenhum bloqueio cadastrado.
          </p>
        )}

        <div className="space-y-3">

          {bloqueios.map((b: any) => (

            <div
              key={b.id}
              className="flex items-center justify-between bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg px-4 py-3"
            >

              <div className="space-y-0.5">

                {b.motivo && (
                  <p className="text-sm font-medium text-gray-800 dark:text-zinc-200">
                    {b.motivo}
                  </p>
                )}

                <p className="text-xs text-gray-500 dark:text-zinc-400">
                  {b.recorrente
                    ? `Toda ${DIAS[b.diaSemana]}`
                    : `${b.dataInicio?.slice(0, 10)} → ${b.dataFim?.slice(0, 10)}`}
                </p>

                <p className="text-xs text-gray-500 dark:text-zinc-400">
                  {b.diaInteiro
                    ? "Dia inteiro"
                    : `${b.horaInicio?.slice(0, 5)} – ${b.horaFim?.slice(0, 5)}`}
                </p>

              </div>

              <button
                onClick={() => deleteMutation.mutate(b.id)}
                disabled={deleteMutation.isPending}
                className="text-red-500 hover:scale-110 transition disabled:opacity-50"
              >
                <Trash2 size={17} />
              </button>

            </div>

          ))}

        </div>

        {/* FECHAR */}

        <button
          onClick={onClose}
          className="mt-6 w-full text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-white transition text-sm"
        >
          Fechar
        </button>

      </div>

    </div>

  )
}