import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useMutation } from "@tanstack/react-query"

import { assinarPlano } from "../../core/api/services/pagamento.service"
import { trocarPlano } from "../../core/api/services/assinatura.service"

export default function PagamentoPage() {

  const navigate = useNavigate()
  const { state } = useLocation()

  const plano = state?.plano
  const pagamento = state?.pagamento

  const mutation = useMutation({

    mutationFn: assinarPlano,

    onSuccess: async () => {

      await trocarPlano(plano.id)

      navigate("/sucesso")

    },

    onError: () => {
      navigate("/erro")
    }

  })

  useEffect(() => {

    if (!plano || !pagamento)
      return

    const [mes, ano] = pagamento.validade.split("/")

    mutation.mutate({

      planoId: plano.id,

      cartao: {

        nomeTitular: pagamento.nomeCartao,
        numero: pagamento.numeroCartao,
        mesExpiracao: mes,
        anoExpiracao: "20" + ano,
        cvv: pagamento.cvv

      }

    })

  }, [])

  return (

    <div className="flex flex-col items-center justify-center h-[60vh] space-y-6">

      <div className="animate-spin w-10 h-10 border-4 border-[#C89B3C] border-t-transparent rounded-full" />

      <p className="text-gray-600 dark:text-zinc-400">
        Processando pagamento...
      </p>

    </div>

  )

}