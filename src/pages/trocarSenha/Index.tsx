import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
import { trocarSenha } from "../../core/api/services/autenticacao.service"
import type { TrocarSenhaRequestDTO } from "../../core/types/requests/trocarSenha-request"
import { toast } from "react-hot-toast"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function TrocarSenhaPage() {

  useDocumentTitle("Trocar senha")

  const { register, handleSubmit, reset } = useForm<{
    senhaAtual: string
    novaSenha: string
    confirmarSenha: string
  }>()

  const mutation = useMutation({

    mutationFn: (data: TrocarSenhaRequestDTO) => trocarSenha(data),

    onSuccess: () => {

      toast.success("Senha alterada com sucesso")

      reset()

    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

  function onSubmit(data: any) {

    if (data.novaSenha !== data.confirmarSenha) {

      toast.error("Senhas não conferem") // validação local, mantida

      return

    }

    mutation.mutate({
      senhaAtual: data.senhaAtual,
      novaSenha: data.novaSenha
    })

  }

  return (

    <div className="flex items-start justify-center w-full bg-white dark:bg-zinc-950">

      <div className="w-full max-w-xl bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-10 border border-zinc-200 dark:border-zinc-800">

        {/* Logo */}

        <div className="text-center mb-8">

          <h1 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            Trocar senha
          </h1>

          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">
            Atualize sua senha de acesso
          </p>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>

            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Senha atual
            </label>

            <input
              type="password"
              {...register("senhaAtual")}
              placeholder="Digite sua senha atual"
              className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
              bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
              focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
              outline-none transition"
            />

          </div>

          <div>

            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Nova senha
            </label>

            <input
              type="password"
              {...register("novaSenha")}
              placeholder="Digite a nova senha"
              className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
              bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
              focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
              outline-none transition"
            />

          </div>

          <div>

            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Confirmar nova senha
            </label>

            <input
              type="password"
              {...register("confirmarSenha")}
              placeholder="Confirme a nova senha"
              className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
              bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
              focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
              outline-none transition"
            />

          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white
            font-medium py-2.5 rounded-lg transition duration-200
            disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mutation.isPending ? "Alterando..." : "Alterar senha"}
          </button>

        </form>

      </div>

    </div>

  )

}