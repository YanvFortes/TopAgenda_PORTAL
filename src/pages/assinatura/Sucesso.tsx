import { useNavigate } from "react-router-dom"

export default function AssinaturaSucessoPage() {

  const navigate = useNavigate()

  return (

    <div className="flex flex-col items-center justify-center h-[70vh] space-y-6">

      <div className="text-green-500 text-5xl">
        ✓
      </div>

      <h1 className="text-2xl font-bold text-gray-800 dark:text-zinc-200">
        Assinatura ativada!
      </h1>

      <p className="text-gray-500 dark:text-zinc-400">
        Seu plano já está ativo.
      </p>

      <button
        onClick={() => navigate("/dashboard")}
        className="bg-[#C89B3C] hover:bg-[#B88A2F] text-white px-6 py-2 rounded-lg"
      >
        Ir para o sistema
      </button>

    </div>

  )

}