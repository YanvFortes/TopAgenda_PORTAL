import { useQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router-dom"

import { listarPlanos } from "../../core/api/services/plano.service"
import { obterAssinatura } from "../../core/api/services/assinatura.service"

import PlanoCard from "./PlanoCard"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function AssinaturaPage() {

  useDocumentTitle("Planos")

  const navigate = useNavigate()

  const { data: planos, isLoading } = useQuery({
    queryKey: ["planos"],
    queryFn: listarPlanos,
  })

  const { data: assinatura } = useQuery({
    queryKey: ["assinatura"],
    queryFn: obterAssinatura,
  })

  function selecionarPlano(plano: any) {

    navigate("/pagamento/dados", {
      state: { plano }
    })

  }

  if (isLoading) {
    return <div className="text-zinc-400">Carregando planos...</div>
  }

  return (

    <div className="max-w-6xl mx-auto space-y-10">

      <div className="text-center space-y-2">

        <h1 className="text-3xl font-bold text-gray-800 dark:text-zinc-200">
          Escolha seu plano
        </h1>

        <p className="text-gray-500 dark:text-zinc-400">
          Comece agora e aumente os agendamentos da sua barbearia
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {planos?.map((plano: any) => (

          <PlanoCard
            key={plano.id}
            plano={plano}
            destaque={assinatura?.planoId === plano.id}
            onSelect={selecionarPlano}
          />

        ))}

      </div>

    </div>

  )

}