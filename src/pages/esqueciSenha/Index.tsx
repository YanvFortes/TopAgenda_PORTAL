import { useState } from "react"
import { Link } from "react-router-dom"
import { esqueciSenha } from "../../core/api/services/autenticacao.service"
import { toast } from "react-hot-toast"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function EsqueciSenhaPage() {

  useDocumentTitle("Esqueci minha senha")

  const [email, setEmail] = useState("")
  const [sucesso, setSucesso] = useState(false)
  const [loading, setLoading] = useState(false)

  async function enviar() {

    if (!email) {
      toast.error("Informe seu email")
      return
    }

    try {

      setLoading(true)

      await esqueciSenha(email)

      setSucesso(true)

    } catch {

      // interceptor do axios já exibe a mensagem do backend

    } finally {

      setLoading(false)

    }

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950 transition-colors">

      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-10 border border-zinc-200 dark:border-zinc-800">

        {/* Logo */}

        <div className="text-center mb-8">

          <img
            src="/logo.png"
            alt="Barba Agenda"
            className="h-16 mx-auto mb-4"
          />

          <h1 className="text-2xl font-semibold text-zinc-800 dark:text-zinc-100">
            Recuperar senha
          </h1>

          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">
            Informe seu email para receber o link de redefinição
          </p>

        </div>

        {sucesso ? (

          <div className="text-center space-y-4">

            <div className="text-green-600 text-lg font-semibold">
              Email enviado
            </div>

            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Verifique sua caixa de entrada e siga as instruções
              para redefinir sua senha.
            </p>

            <Link
              to="/login"
              className="inline-block mt-4 text-[#C89B3C] font-medium hover:underline"
            >
              Voltar para o login
            </Link>

          </div>

        ) : (

          <div className="space-y-5">

            <div>

              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Email
              </label>

              <input
                type="email"
                placeholder="Digite seu email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
                bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
                focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
                outline-none transition"
              />

            </div>

            <button
              onClick={enviar}
              disabled={loading}
              className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white
              font-medium py-2.5 rounded-lg transition duration-200
              disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Enviando..." : "Enviar link de recuperação"}
            </button>

            <div className="text-center text-sm text-zinc-500 dark:text-zinc-400">

              Lembrou sua senha?{" "}

              <Link
                to="/login"
                className="text-[#C89B3C] font-medium hover:underline"
              >
                Voltar ao login
              </Link>

            </div>

          </div>

        )}

        <div className="text-center mt-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} Barba Agenda
        </div>

      </div>

    </div>

  )

}