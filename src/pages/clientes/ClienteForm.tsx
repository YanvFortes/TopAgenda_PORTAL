import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { clienteSchema } from "./cliente.schema"
import type { ClienteFormData } from "./cliente.schema"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  cadastrarCliente,
  editarCliente,
} from "../../core/api/services/cliente.service"

import { toast } from "react-hot-toast"

interface Props {
  cliente?: any
  onSuccess: () => void
}

export default function ClienteForm({ cliente, onSuccess }: Props) {

  const queryClient = useQueryClient()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClienteFormData>({
    resolver: zodResolver(clienteSchema),

    defaultValues: {
      nome: cliente?.nome ?? "",
      telefone: cliente?.telefone ?? "",
      email: cliente?.email ?? "",
    },
  })

  const mutation = useMutation({

    mutationFn: async (data: ClienteFormData) => {

      const payload = {
        ...data,
        email: data.email ?? ""
      }

      if (cliente)
        return editarCliente(cliente.id, payload)

      return cadastrarCliente(payload)

    },

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["clientes"]
      })

      toast.success(
        cliente
          ? "Cliente atualizado!"
          : "Cliente criado!"
      )

      onSuccess()

    },

    onError: () => {
      toast.error("Erro ao salvar cliente")
    }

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


      {/* Telefone */}

      <div>

        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Telefone
        </label>

        <input
          {...register("telefone")}
          placeholder="(51) 99999-9999"
          className={input}
        />

        {errors.telefone && (
          <p className="text-red-500 text-sm mt-1">
            {errors.telefone.message}
          </p>
        )}

      </div>


      {/* Email */}

      <div>

        <label className="block text-sm font-medium text-gray-600 dark:text-zinc-300 mb-1">
          Email
        </label>

        <input
          {...register("email")}
          type="email"
          className={input}
        />

        {errors.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email.message}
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