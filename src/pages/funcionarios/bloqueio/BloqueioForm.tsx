import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { bloqueioSchema } from "./bloqueio.schema"
import type { BloqueioFormData } from "./bloqueio.schema"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { criarBloqueio } from "../../../core/api/services/funcionarioBloqueio.service"

import { toast } from "react-hot-toast"

interface Props {
  funcionarioId: number
  onSuccess: () => void
}

export default function BloqueioForm({ funcionarioId, onSuccess }: Props) {

  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    watch,
  } = useForm<BloqueioFormData>({
    resolver: zodResolver(bloqueioSchema),

    defaultValues: {
      funcionarioId,
      recorrente: true,
      diaInteiro: false,
    },
  })

  const recorrente = watch("recorrente")
  const diaInteiro = watch("diaInteiro")

  const mutation = useMutation({

    mutationFn: criarBloqueio,

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["bloqueios", funcionarioId],
      })

      toast.success("Bloqueio criado!")

      onSuccess()

    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

  const onSubmit = (data: BloqueioFormData) => {

    const payload = {
      ...data,
      horaInicio: data.horaInicio ? `${data.horaInicio}:00` : undefined,
      horaFim: data.horaFim ? `${data.horaFim}:00` : undefined,
    }

    mutation.mutate(payload)

  }

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  const checkbox =
    "accent-[#C89B3C] w-4 h-4"

  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >

      {/* Motivo */}

      <div>

        <label className="block text-sm font-medium mb-1 text-gray-600 dark:text-zinc-300">
          Motivo
        </label>

        <input
          {...register("motivo")}
          placeholder="Ex: Almoço"
          className={input}
        />

      </div>


      {/* Recorrente */}

      <label className="flex items-center gap-2 text-gray-700 dark:text-zinc-300">

        <input
          type="checkbox"
          {...register("recorrente")}
          className={checkbox}
        />

        Recorrente

      </label>


      {/* Dia da semana */}

      {recorrente ? (

        <select
          {...register("diaSemana", { valueAsNumber: true })}
          className={input}
        >

          <option value={1}>Segunda</option>
          <option value={2}>Terça</option>
          <option value={3}>Quarta</option>
          <option value={4}>Quinta</option>
          <option value={5}>Sexta</option>
          <option value={6}>Sábado</option>
          <option value={0}>Domingo</option>

        </select>

      ) : (

        <>

          <input
            type="date"
            {...register("dataInicio")}
            className={input}
          />

          <input
            type="date"
            {...register("dataFim")}
            className={input}
          />

        </>

      )}


      {/* Dia inteiro */}

      <label className="flex items-center gap-2 text-gray-700 dark:text-zinc-300">

        <input
          type="checkbox"
          {...register("diaInteiro")}
          className={checkbox}
        />

        Dia inteiro

      </label>


      {/* Horários */}

      {!diaInteiro && (

        <div className="grid grid-cols-2 gap-3">

          <input
            type="time"
            {...register("horaInicio")}
            className={input}
          />

          <input
            type="time"
            {...register("horaFim")}
            className={input}
          />

        </div>

      )}


      {/* Botão */}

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