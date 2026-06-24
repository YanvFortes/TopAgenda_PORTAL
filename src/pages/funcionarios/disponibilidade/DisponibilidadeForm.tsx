import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { disponibilidadeSchema } from "./disponibilidade.schema"
import type { DisponibilidadeFormData } from "./disponibilidade.schema"

import {
  obterDisponibilidadePorFuncionario,
  salvarDisponibilidadeSemana
} from "../../../core/api/services/funcionarioDisponibilidade.service"

import { useMutation, useQuery } from "@tanstack/react-query"

import { toast } from "react-hot-toast"

interface Props {
  funcionarioId: number
  onSuccess: () => void
}

const diasSemana = [
  { diaSemana: 1, nome: "Segunda" },
  { diaSemana: 2, nome: "Terça" },
  { diaSemana: 3, nome: "Quarta" },
  { diaSemana: 4, nome: "Quinta" },
  { diaSemana: 5, nome: "Sexta" },
  { diaSemana: 6, nome: "Sábado" },
  { diaSemana: 0, nome: "Domingo" },
]

export default function DisponibilidadeForm({
  funcionarioId,
  onSuccess
}: Props) {

  const {
    register,
    handleSubmit,
    setValue,
  } = useForm<DisponibilidadeFormData>({
    resolver: zodResolver(disponibilidadeSchema),
    defaultValues: {
      funcionarioId,
      dias: diasSemana.map(d => ({
        diaSemana: d.diaSemana
      }))
    }
  })

  const { data } = useQuery({
    queryKey: ["disponibilidade", funcionarioId],
    queryFn: () => obterDisponibilidadePorFuncionario(funcionarioId)
  })

  useEffect(() => {

    if (!data) return

    data.forEach(dia => {

      const index = diasSemana.findIndex(
        x => x.diaSemana === dia.diaSemana
      )

      if (index >= 0) {

        setValue(
          `dias.${index}.horaInicio`,
          dia.horaInicio?.slice(0,5)
        )

        setValue(
          `dias.${index}.horaFim`,
          dia.horaFim?.slice(0,5)
        )

      }

    })

  }, [data, setValue])

  const mutation = useMutation({

    mutationFn: salvarDisponibilidadeSemana,

    onSuccess: () => {

      toast.success("Disponibilidade atualizada")

      onSuccess()

    },

    onError: () => {

      toast.error("Erro ao salvar disponibilidade")

    }

  })

  const onSubmit = (data: DisponibilidadeFormData) => {

    const payload = {
      funcionarioId,
      dias: data.dias.map(d => ({
        diaSemana: d.diaSemana,
        horaInicio: d.horaInicio ? `${d.horaInicio}:00` : undefined,
        horaFim: d.horaFim ? `${d.horaFim}:00` : undefined
      }))
    }

    mutation.mutate(payload)

  }

  const input =
    "px-3 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >

      {diasSemana.map((dia, index) => (

        <div
          key={dia.diaSemana}
          className="flex items-center gap-4"
        >

          <div className="w-28 font-medium text-gray-700 dark:text-zinc-300">
            {dia.nome}
          </div>

          <input
            type="time"
            {...register(`dias.${index}.horaInicio`)}
            className={input}
          />

          <span className="text-gray-500 dark:text-zinc-400">
            →
          </span>

          <input
            type="time"
            {...register(`dias.${index}.horaFim`)}
            className={input}
          />

        </div>

      ))}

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