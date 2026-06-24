import { useQuery } from "@tanstack/react-query"
import { listarFuncionariosAtivos } from "../../core/api/services/funcionario.service"
import { obterConfiguracaoFuncionario } from "../../core/api/services/funcionarioServico.service"

import { useState } from "react"

import ServicoConfigModal from "./ServicoConfigModal"

interface Props {
  servico: any
  onClose: () => void
}

export default function ServicoFuncionariosModal({ servico, onClose }: Props) {

  const [selectedFuncionario, setSelectedFuncionario] = useState<any>(null)

  const { data: funcionarios } = useQuery({
    queryKey: ["funcionarios-ativos"],
    queryFn: listarFuncionariosAtivos,
  })

  const { data: configuracoes, isLoading } = useQuery({
    queryKey: ["config-servico", selectedFuncionario?.id],
    queryFn: () =>
      obterConfiguracaoFuncionario(selectedFuncionario.id),
    enabled: !!selectedFuncionario,
  })

  const config =
    configuracoes?.find((x) => x.servicoId === servico.id)

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 forced-0">

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 w-full max-w-lg">

        <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-zinc-200">
          Funcionários — {servico.nome}
        </h2>

        <div className="space-y-2">

          {funcionarios?.map((f) => (

            <button
              key={f.id}
              onClick={() => setSelectedFuncionario(f)}
              className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
            >
              {f.nome}
            </button>

          ))}

        </div>

        <button
          onClick={onClose}
          className="mt-6 text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-white transition"
        >
          Fechar
        </button>

      </div>

      {selectedFuncionario && config && !isLoading && (

        <ServicoConfigModal
          funcionarioId={selectedFuncionario.id}
          servico={config}
          onClose={() => setSelectedFuncionario(null)}
        />

      )}

    </div>

  )

}