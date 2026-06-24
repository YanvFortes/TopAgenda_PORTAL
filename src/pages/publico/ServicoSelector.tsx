import type { ServicoPublicoDTO } from "../../core/types/public/servico-publico"

interface Props {
  servicos: ServicoPublicoDTO[]
  onSelect: (id: number) => void
  cor: string
}

export default function ServicoSelector({
  servicos,
  onSelect
}: Props) {

  return (

    <div className="space-y-4">

      <h2 className="text-lg font-semibold text-white">
        Escolha o serviço
      </h2>

      {servicos.map(s => (

        <button
          key={s.id}
          onClick={() => onSelect(s.id)}
          className="w-full border border-neutral-700 bg-neutral-900 rounded-xl p-4 text-left hover:bg-neutral-800 transition"
        >

          <div className="font-medium text-white">
            {s.nome}
          </div>

          <div className="text-sm text-neutral-400">
            {s.duracaoMinutos} min • R$ {s.preco}
          </div>

        </button>

      ))}

    </div>

  )

}