import { useQuery } from "@tanstack/react-query"
import { verificarTrial, obterAssinatura } from "../../core/api/services/assinatura.service"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { X } from "lucide-react"

export default function TrialWarningCard() {

  const { data: diasRestantes } = useQuery({
    queryKey: ["trial"],
    queryFn: verificarTrial
  })

  const { data: assinatura } = useQuery({
    queryKey: ["assinatura"],
    queryFn: obterAssinatura
  })

  const [oculto, setOculto] = useState(false)

  useEffect(() => {

    if (diasRestantes !== undefined && diasRestantes <= 3) {
      setOculto(false)
    }

  }, [diasRestantes])

  if (assinatura?.status !== 0 || !diasRestantes || diasRestantes <= 0 || oculto)
    return null

  return (

    <div className="bg-[#C89B3C]/10 border border-[#C89B3C]/40 rounded-xl p-4 flex items-center justify-between mb-6">

      <div>

        <p className="font-semibold text-[#C89B3C]">
          Período de teste ativo
        </p>

        <p className="text-sm text-gray-600 dark:text-zinc-300">

          Restam <b>{diasRestantes} dias</b> do seu período gratuito.

          <Link
            to="/assinatura"
            className="ml-2 underline font-medium"
          >
            Assinar plano
          </Link>

        </p>

      </div>

      <button
        onClick={() => setOculto(true)}
        className="text-gray-500 hover:text-gray-800 dark:hover:text-white"
      >
        <X size={18} />
      </button>

    </div>

  )

}