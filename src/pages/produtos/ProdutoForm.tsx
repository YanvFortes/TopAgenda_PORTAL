import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  cadastrarProduto,
  editarProduto,
} from "../../core/api/services/produto.service"

import { toast } from "react-hot-toast"

import {
  produtoSchema,
} from "./produto.schema"

import type { ProdutoFormData } from "./produto.schema"

interface Props {
  produto?: any
  onSuccess: () => void
}

export default function ProdutoForm({ produto, onSuccess }: Props) {

  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProdutoFormData>({
    resolver: zodResolver(produtoSchema) as any,

    defaultValues: {
      nome: produto?.nome ?? "",
      codigoInterno: produto?.codigoInterno ?? "",
      custo: produto?.custo ?? 0,
    },
  })

  const mutation = useMutation({

    mutationFn: (data: ProdutoFormData) => {
      if (produto)
        return editarProduto(produto.id, data)

      return cadastrarProduto(data)
    },

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["produtos"],
      })

      toast.success(produto ? "Produto atualizado!" : "Produto criado!")

      onSuccess()
    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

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
          placeholder="Nome do produto"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700
          bg-white dark:bg-zinc-800 text-gray-800 dark:text-white
          focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
          outline-none transition"
        />

        {errors.nome && (
          <p className="text-red-500 text-sm mt-1">
            {errors.nome.message}
          </p>
        )}
      </div>


      {/* Código interno */}
      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Código interno
        </label>

        <input
          {...register("codigoInterno")}
          placeholder="Ex: POM001"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700
          bg-white dark:bg-zinc-800 text-gray-800 dark:text-white
          focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
          outline-none transition"
        />

        {errors.codigoInterno && (
          <p className="text-red-500 text-sm mt-1">
            {errors.codigoInterno.message}
          </p>
        )}
      </div>


      {/* Custo */}
      <div>
        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Custo
        </label>

        <input
          type="number"
          step="0.01"
          {...register("custo")}
          placeholder="0.00"
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700
          bg-white dark:bg-zinc-800 text-gray-800 dark:text-white
          focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
          outline-none transition"
        />

        {errors.custo && (
          <p className="text-red-500 text-sm mt-1">
            {errors.custo.message}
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