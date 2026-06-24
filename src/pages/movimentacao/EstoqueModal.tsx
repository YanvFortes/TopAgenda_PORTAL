import { useState } from "react"
import MovimentacaoForm from "./MovimentacaoForm"
import MovimentacoesHistorico from ".//MovimentacaoHistorico"

interface Props {
  produto: any
  onClose: () => void
}

export default function EstoqueModal({ produto, onClose }: Props) {

  const [tab, setTab] = useState<"movimentar" | "historico">("movimentar")

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 forced-0">

      <div className="bg-white dark:bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-lg p-6">

        <h2 className="text-lg font-bold mb-4">
          Estoque — {produto.nome}
        </h2>

        <div className="flex gap-3 mb-6">

          <button
            onClick={() => setTab("movimentar")}
            className={`px-4 py-2 rounded-lg text-sm ${
              tab === "movimentar"
                ? "bg-[#C89B3C] text-white"
                : "bg-gray-200 dark:bg-zinc-800"
            }`}
          >
            Movimentar
          </button>

          <button
            onClick={() => setTab("historico")}
            className={`px-4 py-2 rounded-lg text-sm ${
              tab === "historico"
                ? "bg-[#C89B3C] text-white"
                : "bg-gray-200 dark:bg-zinc-800"
            }`}
          >
            Histórico
          </button>

        </div>

        {tab === "movimentar" && (
          <MovimentacaoForm produto={produto} />
        )}

        {tab === "historico" && (
          <MovimentacoesHistorico produto={produto} />
        )}

        <button
          onClick={onClose}
          className="mt-6 text-gray-500 hover:text-white"
        >
          Fechar
        </button>

      </div>

    </div>
  )
}