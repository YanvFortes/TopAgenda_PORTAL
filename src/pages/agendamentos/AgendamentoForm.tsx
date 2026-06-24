import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { agendamentoSchema } from "./agendamento.schema"
import type { AgendamentoFormData } from "./agendamento.schema"

import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query"

import { cadastrarAgendamento } from "../../core/api/services/agendamento.service"
import { listarClientes } from "../../core/api/services/cliente.service"
import { listarFuncionarios } from "../../core/api/services/funcionario.service"
import { listarServicos } from "../../core/api/services/servico.service"

import { toast } from "react-hot-toast"

interface Props {
  inicio: Date
  fim: Date
  onSuccess: () => void
}

function formatDatetimeLocal(date: Date) {

  const pad = (n: number) => String(n).padStart(2, "0")

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`

}

export default function AgendamentoForm({ inicio, fim, onSuccess }: Props) {

  const queryClient = useQueryClient()

  const { data: clientesData } = useQuery({
    queryKey: ["clientes"],
    queryFn: () => listarClientes({ page: 1, pageSize: 100 }),
  })

  const { data: funcionariosData } = useQuery({
    queryKey: ["funcionarios"],
    queryFn: () => listarFuncionarios({ page: 1, pageSize: 100 }),
  })

  const { data: servicosData } = useQuery({
    queryKey: ["servicos"],
    queryFn: () => listarServicos({ page: 1, pageSize: 100 }),
  })

  const clientes = clientesData?.items ?? []
  const funcionarios = funcionariosData?.items ?? []
  const servicos = servicosData?.items ?? []

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { },
  } = useForm<AgendamentoFormData>({
    resolver: zodResolver(agendamentoSchema),

    defaultValues: {
      clienteId: 0,
      funcionarioId: 0,
      servicoId: 0,
      inicio: formatDatetimeLocal(inicio),
      fim: formatDatetimeLocal(fim),
    },

  })

  const mutation = useMutation({

    mutationFn: cadastrarAgendamento,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["agenda"]
      })

      toast.success("Agendamento criado!")

      onSuccess()

    },
  })

  const selectedServicoId = watch("servicoId")

  useEffect(() => {

    if (!selectedServicoId) return

    const servico = servicos.find(
      (s: any) => s.id === Number(selectedServicoId)
    )

    if (!servico) return

    const inicioAtual = new Date(watch("inicio"))

    const novoFim = new Date(inicioAtual)

    novoFim.setMinutes(
      novoFim.getMinutes() + servico.duracaoMinutos
    )

    setValue("fim", formatDatetimeLocal(novoFim))

  }, [selectedServicoId, servicos, setValue, watch])

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  return (

    <form
      onSubmit={handleSubmit((data) =>
        mutation.mutate({
          ...data,
          clienteId: Number(data.clienteId),
          funcionarioId: Number(data.funcionarioId),
          servicoId: Number(data.servicoId),
        })
      )}
      className="space-y-5"
    >

      <div className="grid grid-cols-2 gap-3">

        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
            Início
          </label>

          <input
            type="datetime-local"
            step="60"
            {...register("inicio")}
            className={input}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
            Fim
          </label>

          <input
            type="datetime-local"
            step="60"
            {...register("fim")}
            className={input}
          />
        </div>

      </div>

      <div>

        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Cliente
        </label>

        <select {...register("clienteId", { valueAsNumber: true })} className={input}>

          <option value={0}>Selecione o cliente</option>

          {clientes.map((c: any) => (
            <option key={c.id} value={c.id}>
              {c.nome}
            </option>
          ))}

        </select>

      </div>

      <div>

        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Funcionário
        </label>

        <select {...register("funcionarioId", { valueAsNumber: true })} className={input}>

          <option value={0}>Selecione o funcionário</option>

          {funcionarios.map((f: any) => (
            <option key={f.id} value={f.id}>
              {f.nome}
            </option>
          ))}

        </select>

      </div>

      <div>

        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Serviço
        </label>

        <select {...register("servicoId", { valueAsNumber: true })} className={input}>

          <option value={0}>Selecione o serviço</option>

          {servicos.map((s: any) => (
            <option key={s.id} value={s.id}>
              {s.nome} ({s.duracaoMinutos} min)
            </option>
          ))}

        </select>

      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white py-2.5 rounded-lg transition font-medium"
      >
        {mutation.isPending ? "Salvando..." : "Salvar"}
      </button>

    </form>

  )

}