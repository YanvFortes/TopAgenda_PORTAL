import { Check, X } from "lucide-react"
import type { PlanoDTO } from "../../core/types/entities/plano"

interface Props {
  plano: PlanoDTO
  destaque?: boolean
  onSelect: (plano: PlanoDTO) => void
}

function formatar(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor)
}

/* descrição dinâmica */

function descricaoPlano(id: number) {

  switch (id) {

    case 1:
      return "Ideal para começar"

    case 2:
      return "Para barbearias em crescimento"

    case 3:
      return "Recursos completos e ilimitados"

    default:
      return "Plano profissional"

  }

}

function formatarLimite(valor: number) {

  if (valor >= 999)
    return "Ilimitado"

  return valor

}

export default function PlanoCard({
  plano,
  destaque,
  onSelect,
}: Props) {

  const precoOriginal = plano.precoMensal * 1.2

  return (

    <div
      className={`relative rounded-2xl border p-6 flex flex-col transition-all duration-300 cursor-pointer
      hover:-translate-y-2 hover:shadow-2xl
      ${
        destaque
          ? "border-[#C89B3C] bg-white dark:bg-zinc-900 shadow-xl scale-[1.03]"
          : "border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900"
      }`}
    >

      {/* Badge desconto */}

      <div
        className="absolute top-2 -right-8 -translate-x-1/2
        bg-[#C89B3C]/10 text-[#C89B3C]
        border border-[#C89B3C]/30
        text-xs font-medium px-3 py-1 rounded-full"
      >
        20% OFF
      </div>


      {/* Nome */}

      <h2 className="text-xl font-semibold text-gray-800 dark:text-zinc-200">
        {plano.nome}
      </h2>

      <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
        {descricaoPlano(plano.id)}
      </p>


      {/* Preço */}

      <div className="mt-5">

        <div className="text-gray-400 line-through text-sm">
          {formatar(precoOriginal)}
        </div>

        <div className="text-3xl font-bold text-[#C89B3C]">
          {formatar(plano.precoMensal)}
        </div>

        <div className="text-sm text-gray-500 dark:text-zinc-400">
          /mês
        </div>

      </div>


      {/* Features */}

      <ul className="mt-6 space-y-3 text-sm">

        <li className="flex items-center gap-2 text-gray-700 dark:text-zinc-300">
          <Check size={16} className="text-green-500" />
          Até {formatarLimite(plano.limiteFuncionarios)} profissionais
        </li>

        <li className="flex items-center gap-2 text-gray-700 dark:text-zinc-300">
          <Check size={16} className="text-green-500" />
          {formatarLimite(plano.limiteAgendamentosMes)} agendamentos/mês
        </li>

        <li className="flex items-center gap-2 text-gray-700 dark:text-zinc-300">
          <Check size={16} className="text-green-500" />
          Até {formatarLimite(plano.limiteServicos)} serviços
        </li>

        <li className="flex items-center gap-2">

          {plano.permiteRelatorios
            ? <Check size={16} className="text-green-500"/>
            : <X size={16} className="text-gray-400"/>}

          <span className={
            plano.permiteRelatorios
              ? "text-gray-700 dark:text-zinc-300"
              : "text-gray-400 line-through"
          }>
            Relatórios
          </span>

        </li>

        <li className="flex items-center gap-2">

          {plano.permiteWhatsapp
            ? <Check size={16} className="text-green-500"/>
            : <X size={16} className="text-gray-400"/>}

          <span className={
            plano.permiteWhatsapp
              ? "text-gray-700 dark:text-zinc-300"
              : "text-gray-400 line-through"
          }>
            WhatsApp automático
          </span>

        </li>

      </ul>


      {/* Botão */}

      <button
        onClick={() => onSelect(plano)}
        className={`mt-8 w-full py-2.5 rounded-lg font-medium transition
        ${
          destaque
            ? "bg-[#C89B3C] hover:bg-[#B88A2F] text-white"
            : "bg-zinc-800 hover:bg-zinc-700 text-white"
        }`}
      >
        Escolher plano
      </button>

    </div>

  )

}