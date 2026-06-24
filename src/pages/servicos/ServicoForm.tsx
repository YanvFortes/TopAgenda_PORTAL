import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { servicoSchema } from "./servico.schema"
import type { ServicoFormData } from "./servico.schema"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  cadastrarServico,
  editarServico,
} from "../../core/api/services/servico.service"

import { toast } from "react-hot-toast"

interface Props {
  servico?: any
  onSuccess: () => void
}

export default function ServicoForm({ servico, onSuccess }: Props) {

  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ServicoFormData>({
    resolver: zodResolver(servicoSchema) as any,
    defaultValues: {
      nome: servico?.nome ?? "",
      preco: servico?.preco ?? 0,
      duracaoMinutos: servico?.duracaoMinutos ?? 0,
      ativo: servico?.ativo ?? true,
    },
  })

  const mutation = useMutation({

    mutationFn: (data: ServicoFormData) => {

      if (servico)
        return editarServico(servico.id, data)

      return cadastrarServico(data)

    },

    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: ["servicos"] })

      toast.success(servico ? "Serviço atualizado!" : "Serviço criado!")

      onSuccess()

    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  return (

    <form
      onSubmit={handleSubmit((d) => mutation.mutate(d))}
      className="space-y-5"
    >

      <div>

        <label className="block text-sm font-medium mb-1 text-gray-600 dark:text-zinc-300">
          Nome
        </label>

        <input
          {...register("nome")}
          className={input}
        />

        {errors.nome && (
          <p className="text-red-500 text-sm">
            {errors.nome.message}
          </p>
        )}

      </div>


      <div>

        <label className="block text-sm font-medium mb-1 text-gray-600 dark:text-zinc-300">
          Preço Base
        </label>

        <input
          type="number"
          step="0.01"
          {...register("preco")}
          className={input}
        />

      </div>


      <div>

        <label className="block text-sm font-medium mb-1 text-gray-600 dark:text-zinc-300">
          Duração (min)
        </label>

        <input
          type="number"
          {...register("duracaoMinutos")}
          className={input}
        />

      </div>


      <label className="flex items-center gap-2 cursor-pointer select-none">

        <input
          type="checkbox"
          {...register("ativo")}
          className="accent-[#C89B3C] w-4 h-4"
        />

        <span className="text-sm font-medium text-gray-600 dark:text-zinc-300">
          Ativo
        </span>

      </label>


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