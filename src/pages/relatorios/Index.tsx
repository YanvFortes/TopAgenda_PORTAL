import { useState } from "react"

import {
  baixarRelatorioFaturamento,
  baixarRelatorioComissoes,
  baixarRelatorioAgendamentos,
} from "../../core/api/services/relatorio.service"

import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

import { Download } from "lucide-react"

interface RelatoriCardProps {
  titulo: string
  descricao: string
  onBaixar: (inicio: string, fim: string) => Promise<void>
}

function RelatorioCard({ titulo, descricao, onBaixar }: RelatoriCardProps) {

  const [inicio, setInicio] = useState("")
  const [fim, setFim] = useState("")
  const [loading, setLoading] = useState(false)

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  async function baixar() {

    if (!inicio || !fim)
      return alert("Selecione as datas")

    setLoading(true)

    try {
      await onBaixar(inicio, fim)
    } catch {
    } finally {
      setLoading(false)
    }

  }

  return (

    <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-6 space-y-4">

      <div>

        <h2 className="text-lg font-semibold text-gray-800 dark:text-zinc-100">
          {titulo}
        </h2>

        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
          {descricao}
        </p>

      </div>

      <div className="grid grid-cols-2 gap-4">

        <div>

          <label className="text-sm text-gray-600 dark:text-zinc-300">
            Data início
          </label>

          <input
            type="date"
            value={inicio}
            onChange={(e) => setInicio(e.target.value)}
            className={input}
          />

        </div>

        <div>

          <label className="text-sm text-gray-600 dark:text-zinc-300">
            Data fim
          </label>

          <input
            type="date"
            value={fim}
            onChange={(e) => setFim(e.target.value)}
            className={input}
          />

        </div>

      </div>

      <button
        onClick={baixar}
        disabled={loading}
        className="flex items-center gap-2 bg-[#C89B3C] hover:bg-[#B88A2F] disabled:opacity-60 text-white px-4 py-2 rounded-lg transition"
      >
        <Download size={18} />
        {loading ? "Gerando..." : "Baixar PDF"}
      </button>

    </div>

  )

}

export default function RelatoriosPage() {

  useDocumentTitle("Relatórios")

  return (

    <div className="space-y-6">

      <h1 className="text-2xl font-bold">
        Relatórios
      </h1>

      <div className="flex flex-wrap gap-6">

        <RelatorioCard
          titulo="Faturamento"
          descricao="Receita total, ticket médio e serviços realizados no período."
          onBaixar={baixarRelatorioFaturamento}
        />

        <RelatorioCard
          titulo="Comissões"
          descricao="Comissões por funcionário com valores fixos e percentuais."
          onBaixar={baixarRelatorioComissoes}
        />

        <RelatorioCard
          titulo="Agendamentos"
          descricao="Lista completa de agendamentos com status, cliente e serviço."
          onBaixar={baixarRelatorioAgendamentos}
        />

      </div>
    </div>
  )
}