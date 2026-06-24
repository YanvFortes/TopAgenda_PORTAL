import { useState } from "react"
import { useForm } from "react-hook-form"
import { useMutation } from "@tanstack/react-query"
import { useNavigate, Link } from "react-router-dom"
import { PatternFormat } from "react-number-format"
import { Search } from "lucide-react"

import { register as registerUser } from "../../core/api/services/autenticacao.service"
import { buscarCep } from "../../core/api/services/cep.service"
import { toast } from "react-hot-toast"

import type { RegisterRequestDTO } from "../../core/types/requests/register-request"

import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function RegisterPage() {

  useDocumentTitle("Criar conta")

  const { register, handleSubmit, setValue } = useForm<RegisterRequestDTO>()
  const navigate = useNavigate()

  const [cepValue, setCepValue] = useState("")
  const [cepLoading, setCepLoading] = useState(false)

  const input =
    "w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  const mutation = useMutation({

    mutationFn: registerUser,

    onSuccess: () => {
      toast.success("Conta criada com sucesso!")
      navigate("/login")
    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

  async function handleBuscarCep() {

    const cepLimpo = cepValue.replace(/\D/g, "")

    if (cepLimpo.length !== 8) {
      toast.error("CEP inválido")
      return
    }

    setCepLoading(true)
    const result = await buscarCep(cepLimpo)
    setCepLoading(false)

    if (!result) {
      toast.error("CEP não encontrado")
      return
    }

    setValue("endereco", result.street)
    setValue("cidade", result.city)
    setValue("estado", result.state)
    setValue("cep", cepLimpo)

    toast.success("Endereço preenchido!")

  }

  function onSubmit(data: RegisterRequestDTO) {
    mutation.mutate(data)
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950 transition-colors px-4">

      <div className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-10 border border-zinc-200 dark:border-zinc-800">

        {/* LOGO */}

        <div className="text-center mb-8">

          <img
            src="/logo.png"
            alt="Barba Agenda"
            className="h-16 mx-auto mb-4"
          />

          <h1 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            Criar Conta
          </h1>

          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">
            Configure sua barbearia no sistema
          </p>

        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >

          {/* ================= EMPRESA ================= */}

          <div className="space-y-4">

            <h2 className="font-semibold text-zinc-700 dark:text-zinc-300">
              Empresa
            </h2>

            <input
              {...register("nomeEmpresa")}
              placeholder="Nome da empresa"
              className={input}
            />

            <div className="grid grid-cols-2 gap-4">

              <PatternFormat
                format="##.###.###/####-##"
                placeholder="CNPJ"
                className={input}
                onValueChange={(values) => setValue("cnpj", values.value)}
              />

              <PatternFormat
                format="(##) #####-####"
                placeholder="Telefone da empresa"
                className={input}
                onValueChange={(values) => setValue("telefoneEmpresa", values.value)}
              />

            </div>

            {/* CEP com lupa */}
            <div className="relative">
              <PatternFormat
                format="#####-###"
                placeholder="CEP"
                className="w-full pl-4 pr-10 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"
                onValueChange={(values) => {
                  setCepValue(values.value)
                  setValue("cep", values.value)
                }}
              />
              <button
                type="button"
                onClick={handleBuscarCep}
                disabled={cepLoading}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-[#C89B3C] transition disabled:opacity-50"
              >
                <Search size={16} />
              </button>
            </div>

            <input
              {...register("endereco")}
              placeholder="Endereço"
              className={input}
            />

            <div className="grid grid-cols-2 gap-4">

              <input
                {...register("cidade")}
                placeholder="Cidade"
                className={input}
              />

              <input
                {...register("estado")}
                placeholder="Estado"
                maxLength={2}
                className={input}
              />

            </div>

          </div>

          {/* ================= USUÁRIO ================= */}

          <div className="space-y-4">

            <h2 className="font-semibold text-zinc-700 dark:text-zinc-300">
              Usuário administrador
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                {...register("nome")}
                placeholder="Seu nome"
                className={input}
              />

              <PatternFormat
                format="###.###.###-##"
                placeholder="CPF"
                className={input}
                onValueChange={(values) => setValue("cpf", values.value)}
              />

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <PatternFormat
                format="(##) #####-####"
                placeholder="Telefone"
                className={input}
                onValueChange={(values) => setValue("telefone", values.value)}
              />

              <input
                type="email"
                {...register("email")}
                placeholder="Email"
                className={input}
              />

            </div>

            <input
              type="password"
              {...register("senha")}
              placeholder="Senha"
              className={input}
            />

          </div>

          {/* BOTÃO */}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white font-medium py-2.5 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mutation.isPending ? "Criando..." : "Criar Conta"}
          </button>

        </form>

        {/* LOGIN */}

        <div className="text-center mt-6 text-sm text-zinc-500 dark:text-zinc-400">

          Já possui conta?{" "}

          <Link
            to="/login"
            className="text-[#C89B3C] font-medium hover:underline"
          >
            Entrar
          </Link>

        </div>

      </div>

    </div>

  )

}