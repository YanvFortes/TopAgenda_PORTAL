import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { listarEmpresas } from "../../core/api/services/empresa.service"
import type { EmpresaDTO } from "../../core/types/entities/empresa"

interface Props {
  onSelect: (empresa: EmpresaDTO) => void
  selectedId?: number
}

export default function EmpresaSelector({ onSelect, selectedId }: Props) {

  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const { data, isLoading } = useQuery({
    queryKey: ["empresas", page, search],
    queryFn: () => listarEmpresas(page, 10, search)
  })

  return (

    <div className="space-y-2">

      <input
        placeholder="Buscar empresa..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value)
          setPage(1)
        }}
        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700
        bg-white dark:bg-zinc-800 text-gray-800 dark:text-white
        focus:ring-2 focus:ring-[#C89B3C]"
      />

      <div className="border rounded-lg bg-white dark:bg-zinc-800 shadow max-h-52 overflow-auto">

        {isLoading && (
          <div className="p-3 text-sm text-gray-500">Carregando...</div>
        )}

        {data?.items?.map((e: EmpresaDTO) => (

          <div
            key={e.id}
            onClick={() => onSelect(e)}
            className={`px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-zinc-700 flex items-center justify-between
              ${selectedId === e.id ? "bg-amber-50 dark:bg-zinc-700 font-medium text-[#C89B3C]" : ""}
            `}
          >
            {e.nome}
            {selectedId === e.id && (
              <span className="text-xs text-[#C89B3C]">Selecionada</span>
            )}
          </div>

        ))}

      </div>

      {/* Paginação */}

      {data && (

        <div className="flex justify-between text-sm">

          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Anterior
          </button>

          <span>
            Página {page}
          </span>

          <button
            disabled={(page * 10) >= data.total}
            onClick={() => setPage(page + 1)}
          >
            Próxima
          </button>

        </div>

      )}

    </div>

  )

}