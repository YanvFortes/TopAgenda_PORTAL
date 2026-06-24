import { useSearchParams, useNavigate, Link } from "react-router-dom"
import { useState } from "react"
import { resetarSenha } from "../../core/api/services/autenticacao.service"
import { toast } from "react-hot-toast"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function ResetarSenhaPage() {

  useDocumentTitle("Redefinir senha")

  const [params] = useSearchParams()
  const navigate = useNavigate()

  const email = params.get("email") ?? ""
  const token = params.get("token") ?? ""

  const [senha, setSenha] = useState("")
  const [confirmarSenha, setConfirmarSenha] = useState("")
  const [loading, setLoading] = useState(false)
  const [sucesso, setSucesso] = useState(false)

  async function salvar() {

    if (!senha || !confirmarSenha) {
      toast.error("Preencha todos os campos")
      return
    }

    if (senha !== confirmarSenha) {
      toast.error("Senhas não conferem")
      return
    }

    try {

      setLoading(true)

      await resetarSenha({
        email,
        token,
        novaSenha: senha
      })

      setSucesso(true)

    } catch {

      toast.error("Token inválido ou expirado")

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
            Redefinir senha
          </h1>

          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">
            Crie uma nova senha para sua conta
          </p>

        </div>

        {sucesso ? (

          <div className="text-center space-y-4">

            <div className="text-green-600 text-lg font-semibold">
              Senha alterada com sucesso
            </div>

            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Agora você já pode acessar sua conta normalmente.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-4 bg-[#C89B3C] hover:bg-[#B88A2F] text-white px-6 py-2 rounded-lg"
            >
              Ir para o login
            </button>

          </div>

        ) : (

          <div className="space-y-5">

            <div>

              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Nova senha
              </label>

              <input
                type="password"
                placeholder="Digite sua nova senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
                bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
                focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
                outline-none transition"
              />

            </div>

            <div>

              <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
                Confirmar senha
              </label>

              <input
                type="password"
                placeholder="Confirme sua nova senha"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
                bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
                focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
                outline-none transition"
              />

            </div>

            <button
              onClick={salvar}
              disabled={loading}
              className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white
              font-medium py-2.5 rounded-lg transition duration-200
              disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Alterando..." : "Alterar senha"}
            </button>

            <div className="text-center text-sm text-zinc-500 dark:text-zinc-400">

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