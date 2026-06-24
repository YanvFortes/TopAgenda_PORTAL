interface Props {
  onSelect: (date: Date) => void
  cor: string
}

export default function DiaSelector({ onSelect }: Props) {

  const dias = Array.from({ length: 7 }).map((_, i) => {

    const d = new Date()

    d.setDate(d.getDate() + i)

    return d

  })

  return (

<div className="space-y-4">

      <h2 className="text-lg font-semibold text-white">
        Escolha o dia
      </h2>

      <div className="grid grid-cols-3 gap-3">

        {dias.map(d => (

          <button
            key={d.toISOString()}
            onClick={() => onSelect(d)}
            className="border border-neutral-700 bg-neutral-900 text-white rounded-xl p-3 hover:bg-neutral-800 transition"
          >

            {d.toLocaleDateString()}

          </button>

        ))}

      </div>

    </div>

  )

}