import { useQuery } from "@tanstack/react-query"
import { obterMovimentacoesPorProduto } from "../../core/api/services/movimentoEstoque.service"

interface Props {
  produto: any
}

export default function MovimentacoesHistorico({ produto }: Props) {

  const { data } = useQuery({
    queryKey: ["movimentacoes", produto.id],
    queryFn: () => obterMovimentacoesPorProduto(produto.id)
  })

  return (

    <div className="space-y-3 max-h-[350px] overflow-auto">

      {data?.map((m: any) => (

        <div
          key={m.id}
          className="p-3 rounded-lg border border-gray-200 dark:border-zinc-800"
        >

          <div className="flex justify-between text-sm">

            <span>
              {m.tipo === 0 ? "Entrada" : "Saída"}
            </span>

            <span className="font-semibold">
              {m.quantidade}
            </span>

          </div>

          <div className="text-xs text-gray-500 mt-1">
            {new Date(m.dataMovimentacao).toLocaleString()}
          </div>

          {m.observacao && (
            <div className="text-sm mt-1">
              {m.observacao}
            </div>
          )}

        </div>

      ))}

    </div>

  )
}