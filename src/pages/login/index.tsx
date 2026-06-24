import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../../core/api/services/autenticacao.service";
import { useAuth } from "../../core/auth/AuthContext";
import type { AutenticacaoDTO } from "../../core/types/requests/login-request";
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle";

export default function LoginPage() {
  useDocumentTitle("Login");

  const { register, handleSubmit } = useForm<AutenticacaoDTO>();
  const { login: authLogin } = useAuth();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (response) => {
      authLogin(response.conteudo);
      navigate("/");
    },
  });

  function onSubmit(data: AutenticacaoDTO) {
    mutation.mutate(data);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-zinc-950 transition-colors">

      <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-10 border border-zinc-200 dark:border-zinc-800">

        {/* Logo */}
        <div className="text-center mb-8">

          <img
            src="/logo.png"
            alt="Top Agenda"
            className="h-16 mx-auto mb-4"
          />

          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-2">
            Entre para gerenciar sua agenda
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Usuário
            </label>

            <input
              {...register("usuario")}
              placeholder="Digite seu usuário"
              className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
              bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
              focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
              outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-600 dark:text-zinc-300 mb-1">
              Senha
            </label>

            <input
              type="password"
              {...register("senha")}
              placeholder="Digite sua senha"
              className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700
              bg-white dark:bg-zinc-800 text-zinc-800 dark:text-white
              focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C]
              outline-none transition"
            />

            <div className="text-right mt-1">

              <Link
                to="/esqueci-senha"
                className="text-xs text-[#C89B3C] hover:underline"
              >
                Esqueci minha senha
              </Link>

            </div>

          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white
            font-medium py-2.5 rounded-lg transition duration-200
            disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {mutation.isPending ? "Entrando..." : "Entrar"}
          </button>

        </form>

        <div className="text-center mt-6 text-sm text-zinc-500 dark:text-zinc-400">
          Não possui conta?{" "}
          <Link
            to="/register"
            className="text-[#C89B3C] font-medium hover:underline"
          >
            Criar conta
          </Link>
        </div>

        <div className="text-center mt-8 text-xs text-zinc-400">
          © {new Date().getFullYear()} Top Agenda
        </div>

      </div>
    </div>
  );
}