import { useState, useMemo } from "react"
import { useQuery } from "@tanstack/react-query"

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"

import { TrendingUp, Users, Wallet } from "lucide-react"

import {
  obterResumo,
  obterReceitaPorDia,
  obterReceitaPorFuncionario,
} from "../../core/api/services/dashboard.service"

import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

function calcularPeriodo(dias: number) {
  const fim = new Date()
  const inicio = new Date()

  inicio.setDate(fim.getDate() - dias)

  return {
    inicio: inicio.toISOString(),
    fim: fim.toISOString(),
  }
}

function formatar(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor)
}

export default function DashboardPage() {

  useDocumentTitle("Dashboard")

  const [dias, setDias] = useState(7)

  const { inicio, fim } = useMemo(() => calcularPeriodo(dias), [dias])

  const resumoQuery = useQuery({
    queryKey: ["dashboard-resumo", inicio, fim],
    queryFn: () => obterResumo(inicio, fim),
  })

  const receitaDiaQuery = useQuery({
    queryKey: ["dashboard-receita-dia", inicio, fim],
    queryFn: () => obterReceitaPorDia(inicio, fim),
  })

  const receitaFuncionarioQuery = useQuery({
    queryKey: ["dashboard-receita-funcionario", inicio, fim],
    queryFn: () => obterReceitaPorFuncionario(inicio, fim),
  })

  if (resumoQuery.isLoading) {
    return <p className="text-zinc-400">Carregando dashboard...</p>
  }

  const resumo = resumoQuery.data

  const pieColors = [
    "#C89B3C",
    "#6366F1",
    "#22C55E",
    "#EF4444",
    "#F97316",
    "#14B8A6",
    "#A855F7",
    "#06B6D4",
    "#84CC16",
  ]

  const receitaDiaData =
    receitaDiaQuery.data?.map((d: any) => ({
      data: new Date(d.data).toLocaleDateString("pt-BR"),
      valor: d.receita,
    })) ?? []

  const receitaFuncionarioData =
    receitaFuncionarioQuery.data?.map((f: any) => ({
      nome: f.funcionario,
      valor: f.receita,
    })) ?? []


  return (
    <div className="space-y-8">

      {/* Filtro */}
      <div className="flex gap-3">

        {[7, 30, 90].map((d) => (

          <button
            key={d}
            onClick={() => setDias(d)}
            className={`px-4 py-2 rounded-lg transition text-sm
            ${dias === d
                ? "bg-[#C89B3C] text-white"
                : "bg-gray-200 dark:bg-zinc-800 dark:text-zinc-300"
              }`}
          >
            Últimos {d} dias
          </button>

        ))}

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">

        {/* Receita */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

          <div className="flex justify-between">

            <span className="text-gray-500 dark:text-zinc-400">
              Receita Total
            </span>

            <TrendingUp className="text-[#C89B3C]" />

          </div>

          <h2 className="text-2xl font-bold mt-4 text-[#C89B3C]">
            {formatar(resumo?.receitaTotal ?? 0)}
          </h2>

        </div>

        {/* Ticket Médio */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

          <div className="flex justify-between">

            <span className="text-gray-500 dark:text-zinc-400">
              Ticket Médio
            </span>

            <Wallet className="text-[#C89B3C]" />

          </div>

          <h2 className="text-2xl font-bold mt-4 text-[#C89B3C]">
            {formatar(resumo?.ticketMedio ?? 0)}
          </h2>

        </div>

        {/* Agendamentos */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

          <div className="flex justify-between">

            <span className="text-gray-500 dark:text-zinc-400">
              Agendamentos
            </span>

            <Users className="text-[#C89B3C]" />

          </div>

          <h2 className="text-2xl font-bold mt-4 text-[#C89B3C]">
            {resumo?.totalAgendamentos ?? 0}
          </h2>

        </div>

        {/* Cancelados */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

          <span className="text-gray-500 dark:text-zinc-400">
            Cancelados
          </span>

          <h2 className="text-2xl font-bold mt-4 text-red-500">
            {resumo?.totalCancelados ?? 0}
          </h2>

        </div>

        {/* Não Compareceu */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

          <span className="text-gray-500 dark:text-zinc-400">
            Não Compareceu
          </span>

          <h2 className="text-2xl font-bold mt-4 text-orange-500">
            {resumo?.totalNaoCompareceu ?? 0}
          </h2>

        </div>

      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Receita por Dia */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

          <h3 className="font-semibold mb-6 text-gray-800 dark:text-zinc-200">
            Receita por Dia
          </h3>

          <div style={{ width: "100%", height: 300 }}>

            <ResponsiveContainer>

              <LineChart data={receitaDiaData}>

                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />

                <XAxis dataKey="data" stroke="#A1A1AA" />

                <YAxis stroke="#A1A1AA" />

                <Tooltip
                  formatter={(v) =>
                    typeof v === "number" ? formatar(v) : v
                  }
                  contentStyle={{
                    background: "#18181B",
                    border: "1px solid #27272A",
                    color: "#E4E4E7",
                  }}
                />

                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="#C89B3C"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* Receita por Funcionário */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-sm p-6">

          <h3 className="font-semibold mb-6 text-gray-800 dark:text-zinc-200">
            Receita por Funcionário
          </h3>

          <div style={{ width: "100%", height: 300 }}>

            <ResponsiveContainer>

              <PieChart>

                <Pie
                  data={receitaFuncionarioData}
                  dataKey="valor"
                  nameKey="nome"
                  outerRadius={100}
                  label
                >

                  {receitaFuncionarioData.map((_, index) => (

                    <Cell
                      key={index}
                      fill={pieColors[index % pieColors.length]}
                    />

                  ))}

                </Pie>

                <Tooltip
                  formatter={(v) =>
                    typeof v === "number" ? formatar(v) : v
                  }
                  contentStyle={{
                    background: "#18181B",
                    border: "1px solid #27272A",
                    color: "#E4E4E7",
                  }}
                />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>

    </div>
  )
}