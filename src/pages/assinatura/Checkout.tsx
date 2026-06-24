import { useLocation, useNavigate } from "react-router-dom"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function CheckoutPage() {

  useDocumentTitle("")

  const navigate = useNavigate()
  const { state } = useLocation()

  const plano = state?.plano
  const pagamento = state?.pagamento ?? null

  if (!plano) {
    navigate("/assinatura")
    return null
  }

  function confirmar() {

    navigate("/pagamento", {
      state: {
        plano,
        pagamento
      }
    })
  }

  function voltar() {
    navigate(-1)
  }

  function formatarLimite(valor: number) {
    return valor >= 999 ? "Ilimitado" : valor
  }

  return (

    <div className="max-w-xl mx-auto space-y-8 p-6">

      <h1 className="text-2xl font-bold">
        Confirmar assinatura
      </h1>

      {/* Plano */}

      <div className="border rounded-xl p-6 bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800">

        <h2 className="text-lg font-semibold">
          Plano {plano.nome}
        </h2>

        <p className="text-[#C89B3C] text-3xl font-bold mt-2">
          R$ {plano.precoMensal}/mês
        </p>

        <ul className="mt-4 text-sm space-y-1 text-gray-600 dark:text-zinc-400">

          <li>{formatarLimite(plano.limiteFuncionarios)} profissionais</li>
          <li>{formatarLimite(plano.limiteServicos)} serviços</li>
          <li>{formatarLimite(plano.limiteAgendamentosMes)} agendamentos/mês</li>

        </ul>

      </div>

      {/* Dados pagamento */}

      <div className="border rounded-xl p-6">

        <h3 className="font-medium mb-2">
          Pagamento
        </h3>

        <p className="text-sm text-gray-500">

          Cartão final ****
          {pagamento?.numeroCartao
            ? pagamento.numeroCartao.slice(-4)
            : "****"}

        </p>

      </div>

      <div className="space-y-3">

        <button
          onClick={voltar}
          className="w-full border border-gray-300 dark:border-zinc-700 py-3 rounded-lg text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
        >
          Voltar
        </button>

        <button
          onClick={confirmar}
          className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white py-3 rounded-lg"
        >
          Confirmar pagamento
        </button>

      </div>

    </div>

  )
}