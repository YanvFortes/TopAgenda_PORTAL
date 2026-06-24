import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { funcionarioSchema } from "./funcionario.schema"
import type { FuncionarioFormData } from "./funcionario.schema"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  cadastrarFuncionario,
  editarFuncionario
} from "../../core/api/services/funcionario.service"

import { toast } from "react-hot-toast"

interface Props {
  funcionario?: any
  onSuccess: () => void
}

export default function FuncionarioForm({ funcionario, onSuccess }: Props) {

  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FuncionarioFormData>({
    resolver: zodResolver(funcionarioSchema),

    defaultValues: {
      nome: funcionario?.nome ?? "",
      funcao: funcionario?.funcao ?? "",
    },
  })

  const mutation = useMutation({

    mutationFn: async (data: FuncionarioFormData) => {

      if (funcionario)
        return editarFuncionario(funcionario.id, data)

      return cadastrarFuncionario(data)

    },

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["funcionarios"]
      })

      toast.success(
        funcionario
          ? "Funcionário atualizado!"
          : "Funcionário criado!"
      )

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

      {/* Nome */}

      <div>

        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Nome
        </label>

        <input
          {...register("nome")}
          className={input}
        />

        {errors.nome && (
          <p className="text-red-500 text-sm mt-1">
            {errors.nome.message}
          </p>
        )}

      </div>


      {/* Função */}

      <div>

        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Função
        </label>

        <input
          {...register("funcao")}
          placeholder="Ex: Barbeiro, Recepcionista"
          className={input}
        />

        {errors.funcao && (
          <p className="text-red-500 text-sm mt-1">
            {errors.funcao.message}
          </p>
        )}

      </div>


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