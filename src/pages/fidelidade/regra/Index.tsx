import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { cadastrarRegraFidelidade } from "../../../core/api/services/regraFidelidade.service"
import { listarServicos } from "../../../core/api/services/servico.service"

import { useState } from "react"

import { toast } from "react-hot-toast"

export default function RegrasFidelidadePage() {

  const queryClient = useQueryClient()

  const [servicoId, setServicoId] = useState<number | null>(null)
  const [quantidadeNecessaria, setQuantidadeNecessaria] = useState<number>(10)

  const { data: servicos } = useQuery({

    queryKey: ["servicos"],

    queryFn: () =>
      listarServicos({
        page: 1,
        pageSize: 200
      })

  })

  const mutation = useMutation({

    mutationFn: cadastrarRegraFidelidade,

    onSuccess: () => {

      toast.success("Regra criada!")

      queryClient.invalidateQueries({
        queryKey: ["regras-fidelidade"]
      })

      setServicoId(null)
      setQuantidadeNecessaria(10)

    },

    onError: () => {
      toast.error("Erro ao criar regra")
    }

  })

  function criar() {

    if (!servicoId) {
      toast.error("Selecione um serviço")
      return
    }

    mutation.mutate({

      servicoId,
      quantidadeNecessaria,
      ativa: true

    })

  }

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  return (

    <div className="space-y-6 max-w-2xl">

      <h1 className="text-2xl font-bold">
        Regras de Fidelidade
      </h1>

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-6 space-y-6">

        {/* Serviço */}

        <div>

          <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
            Serviço
          </label>

          <select
            value={servicoId ?? ""}
            onChange={(e) =>
              setServicoId(Number(e.target.value))
            }
            className={input}
          >

            <option value="">
              Selecione um serviço
            </option>

            {servicos?.items.map((s) => (

              <option key={s.id} value={s.id}>
                {s.nome}
              </option>

            ))}

          </select>

          <p className="text-xs text-gray-500 mt-1">
            Serviço que participará da regra de fidelidade
          </p>

        </div>

        {/* Quantidade */}

        <div>

          <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
            Quantidade necessária
          </label>

          <input
            type="number"
            value={quantidadeNecessaria}
            onChange={(e) =>
              setQuantidadeNecessaria(Number(e.target.value))
            }
            className={input}
          />

          <p className="text-xs text-gray-500 mt-1">
            Quantos serviços o cliente precisa fazer para ganhar um grátis
          </p>

        </div>

        {/* Exemplo visual */}

        <div className="bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded-lg p-4">

          <p className="text-sm text-gray-600 dark:text-zinc-300">

            Exemplo:

          </p>

          <p className="text-sm font-medium text-gray-800 dark:text-white mt-1">

            A cada <span className="text-[#C89B3C]">{quantidadeNecessaria}</span> serviços realizados,
            o cliente ganha <span className="text-green-600">1 serviço grátis</span>.

          </p>

        </div>

        {/* Botão */}

        <button
          onClick={criar}
          disabled={mutation.isPending}
          className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white py-2.5 rounded-lg transition font-medium"
        >

          {mutation.isPending
            ? "Criando..."
            : "Criar regra de fidelidade"}

        </button>

      </div>

    </div>

  )

}