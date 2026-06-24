import { useForm } from "react-hook-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  vincularServicoFuncionario,
  atualizarServicoFuncionario,
} from "../../core/api/services/funcionarioServico.service"

import type { FuncionarioServicoConfigDTO } from "../../core/types/utils/funcionario-servico-config"

import { toast } from "react-hot-toast"

interface Props {
  funcionarioId: number
  servico: FuncionarioServicoConfigDTO
  onClose: () => void
}

export default function ServicoConfigModal({
  funcionarioId,
  servico,
  onClose,
}: Props) {

  const queryClient = useQueryClient()

  const { register, handleSubmit } = useForm({
    defaultValues: {
      percentualComissao: servico?.percentualComissao ?? 0,
      valorFixoComissao: servico?.valorFixoComissao ?? "",
      precoPersonalizado: servico?.precoPersonalizado ?? "",
    },
  })

  const mutation = useMutation({

    mutationFn: (data: any) => {

      const dto = {
        funcionarioId,
        servicoId: servico.servicoId,
        percentualComissao: Number(data.percentualComissao),
        valorFixoComissao: Number(data.valorFixoComissao) || null,
        precoPersonalizado: Number(data.precoPersonalizado) || null,
      }

      return servico.vinculado
        ? atualizarServicoFuncionario(dto)
        : vincularServicoFuncionario(dto)

    },

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["config-servico"],
      })

      toast.success("Configuração salva!")

      onClose()

    },

    onError: () => {
      toast.error("Erro ao salvar configuração")
    },

  })

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4 forced-0">

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-6">

        <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-zinc-200">
          {servico.servicoNome}
        </h2>

        <form
          onSubmit={handleSubmit((d) => mutation.mutate(d))}
          className="space-y-5"
        >

          <div>

            <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
              Preço personalizado
            </label>

            <input
              type="number"
              step="0.01"
              placeholder="Opcional"
              {...register("precoPersonalizado")}
              className={input}
            />

          </div>


          <div>

            <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
              Comissão %
            </label>

            <input
              type="number"
              placeholder="0 - 100"
              {...register("percentualComissao")}
              className={input}
            />

          </div>


          <div>

            <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
              Comissão fixa
            </label>

            <input
              type="number"
              step="0.01"
              placeholder="Opcional"
              {...register("valorFixoComissao")}
              className={input}
            />

          </div>


          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white py-2.5 rounded-lg transition font-medium"
          >
            {mutation.isPending ? "Salvando..." : "Salvar"}
          </button>

        </form>

        <button
          onClick={onClose}
          className="mt-6 text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-white transition"
        >
          Cancelar
        </button>

      </div>

    </div>

  )

}