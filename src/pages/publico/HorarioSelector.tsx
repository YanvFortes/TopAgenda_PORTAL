import { useQuery } from "@tanstack/react-query"

import { obterHorariosDisponiveis } from "../../core/api/services/agendamento.service"

interface Props {
  slugEmpresa: string
  funcionarioId: number
  servicoId: number
  dia: Date
  onSelect: (hora: string) => void
  cor: string
}

export default function HorarioSelector({
  slugEmpresa,
  funcionarioId,
  servicoId,
  dia,
  onSelect,
  cor
}: Props) {

  const { data, isLoading } = useQuery({

    queryKey: ["horarios", slugEmpresa, funcionarioId, servicoId, dia],

    queryFn: () =>
      obterHorariosDisponiveis(slugEmpresa, funcionarioId, servicoId, dia)

  })

   if (isLoading)
    return <div className="text-neutral-400">Carregando horários...</div>

  if (!data?.length)
    return <div className="text-neutral-400">Nenhum horário disponível</div>

  return (

    <div className="grid grid-cols-3 gap-3">

      {data.map(h => {

        const hora = new Date(h)
          .toLocaleTimeString("pt-BR", {
            hour: "2-digit",
            minute: "2-digit"
          })

        return (

          <button
            key={h}
            onClick={() => onSelect(hora)}
            style={{ backgroundColor: cor }}
            className="text-white p-3 rounded-xl hover:opacity-90 transition"
          >

            {hora}

          </button>

        )

      })}

    </div>

  )

}