import type { FidelidadeClienteDTO } from "../../core/types/entities/fidelidade-cliente"

interface Props {
  fidelidade: FidelidadeClienteDTO
  regraQuantidade: number
  onConsumir: () => void
}

export default function FidelidadeClienteCard({
  fidelidade,
  regraQuantidade,
  onConsumir
}: Props) {

  const progresso =
    Math.min(
      (fidelidade.quantidadeAtual / regraQuantidade) * 100,
      100
    )

  return (

    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 space-y-4">

      <div className="flex justify-between">

        <h3 className="font-semibold">
          Serviço: {fidelidade.nomeServico}
        </h3>

        {fidelidade.premioDisponivel && (

          <span className="text-green-600 font-medium">
            Prêmio disponível
          </span>

        )}

      </div>

      <div className="w-full h-3 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">

        <div
          className="h-full bg-[#C89B3C]"
          style={{ width: `${progresso}%` }}
        />

      </div>

      <div className="text-sm text-zinc-500">

        {fidelidade.quantidadeAtual} / {regraQuantidade}

      </div>

      {fidelidade.premioDisponivel && (

        <button
          onClick={onConsumir}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Consumir prêmio
        </button>

      )}

    </div>

  )

}