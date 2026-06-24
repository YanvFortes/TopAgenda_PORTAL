import type { FuncionarioPublicoDTO } from "../../core/types/public/funcionario-publico"

interface Props {
  funcionarios: FuncionarioPublicoDTO[]
  onSelect: (id: number) => void
  cor: string
}

export default function FuncionarioSelector({
  funcionarios,
  onSelect
}: Props) {

  return (

    <div className="space-y-4">

      <h2 className="text-lg font-semibold text-white">
        Escolha o profissional
      </h2>

      {funcionarios.map(f => (

        <button
          key={f.id}
          onClick={() => onSelect(f.id)}
          className="w-full border border-neutral-700 bg-neutral-900 rounded-xl p-4 text-left hover:bg-neutral-800 transition"
        >

          <div className="font-medium text-white">
            {f.nome}
          </div>

        </button>

      ))}

    </div>

  )

}