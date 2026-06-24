import { useState, useEffect } from "react"
import { DataGrid } from "@mui/x-data-grid"
import type { GridColDef, GridPaginationModel } from "@mui/x-data-grid"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import {
  listarProdutos,
  deletarProduto,
} from "../../core/api/services/produto.service"

import ProdutoModal from "./ProdutoModal"
import EstoqueModal from "../movimentacao/EstoqueModal"

import ConfirmDialog from "../../components/ui/ConfirmDialog"

import { Plus, Pencil, Trash2, Package, Boxes } from "lucide-react"

import { toast } from "react-hot-toast"

import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

import { ptBRDataGrid } from "../../core/utils/datagridLocale"

import { useTheme } from "@mui/material/styles"
import useMediaQuery from "@mui/material/useMediaQuery"

export default function ProdutosPage() {

  useDocumentTitle("Estoque")

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  const queryClient = useQueryClient()

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState<any>(null)

  const [estoqueProduto, setEstoqueProduto] = useState<any>(null)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const [paginationModel, setPaginationModel] =
    useState<GridPaginationModel>({
      page: 0,
      pageSize: 10,
    })

  useEffect(() => {

    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 400)

    return () => clearTimeout(timer)

  }, [search])

  const { data, isLoading } = useQuery({

    queryKey: ["produtos", paginationModel, debouncedSearch],

    queryFn: () =>
      listarProdutos({
        page: paginationModel.page + 1,
        pageSize: paginationModel.pageSize,
        search: debouncedSearch
      }),

  })

  const deleteMutation = useMutation({

    mutationFn: deletarProduto,

    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: ["produtos"] })

      toast.success("Produto excluído!")

      setConfirmOpen(false)
      setDeleteId(null)

    },

    onError: () => {

      toast.error("Erro ao excluir produto")

    },

  })

  const columns: GridColDef[] = [

    { field: "nome", headerName: "Produto", flex: 1 },

    { field: "codigoInterno", headerName: "Código", flex: 1 },

    {
      field: "custo",
      headerName: "Custo",
      flex: 1,
      renderCell: (params) =>
        new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        }).format(params.value),
    },

    {
      field: "quantidadeEstoque",
      headerName: "Estoque",
      flex: 1,
    },

    {
      field: "acoes",
      headerName: "Ações",
      width: 140,
      sortable: false,

      renderCell: (params) => (

        <div className="flex gap-3 mt-3">

          <button
            className="text-indigo-600 hover:scale-110 transition"
            onClick={() => setEstoqueProduto(params.row)}
          >
            <Boxes size={18} />
          </button>

          <button
            className="text-blue-600 hover:scale-110 transition"
            onClick={() => {
              setSelected(params.row)
              setModalOpen(true)
            }}
          >
            <Pencil size={18} />
          </button>

          <button
            className="text-red-600 hover:scale-110 transition"
            onClick={() => {
              setDeleteId(params.row.id)
              setConfirmOpen(true)
            }}
          >
            <Trash2 size={18} />
          </button>

        </div>

      )
    }

  ]

  return (

    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Package size={22} />
          Estoque
        </h1>

        <button
          onClick={() => {
            setSelected(null)
            setModalOpen(true)
          }}
          className="flex items-center gap-2 bg-[#C89B3C] text-white px-4 py-2 rounded-lg hover:bg-[#B88A2F]"
        >
          <Plus size={18} />
          Novo Produto
        </button>

      </div>

      {/* DESKTOP */}

      {!isMobile && (

        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-4">

          {/* SEARCH */}

          <div className="flex justify-between items-center mb-4">

            <input
              placeholder="Buscar produto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-72 px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] outline-none"
            />

          </div>

          <div style={{ height: 500 }}>

            <DataGrid
              rows={data?.items ?? []}
              columns={columns}

              loading={isLoading}

              rowCount={data?.total ?? 0}

              paginationMode="server"

              paginationModel={paginationModel}

              onPaginationModelChange={setPaginationModel}

              pageSizeOptions={[10, 50, 100]}

              disableRowSelectionOnClick

              localeText={ptBRDataGrid}

              getRowId={(row) => row.id}
            />

          </div>

        </div>

      )}

      {/* MOBILE */}

      {isMobile && (

        <div className="space-y-4">

          <input
            placeholder="Buscar produto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] outline-none"
          />

          {isLoading && (
            <p className="text-center text-gray-500">Carregando...</p>
          )}

          {data?.items?.map((produto: any) => (

            <div
              key={produto.id}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-4"
            >

              <div className="font-semibold text-lg">
                {produto.nome}
              </div>

              <div className="text-sm text-gray-500 mt-1">
                Código: {produto.codigoInterno}
              </div>

              <div className="text-sm text-gray-500">
                Custo: {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(produto.custo)}
              </div>

              <div className="text-sm text-gray-500">
                Estoque: {produto.quantidadeEstoque}
              </div>

              <div className="flex gap-4 mt-4">

                <button
                  className="text-indigo-600"
                  onClick={() => setEstoqueProduto(produto)}
                >
                  <Boxes size={20} />
                </button>

                <button
                  className="text-blue-600"
                  onClick={() => {
                    setSelected(produto)
                    setModalOpen(true)
                  }}
                >
                  <Pencil size={20} />
                </button>

                <button
                  className="text-red-600"
                  onClick={() => {
                    setDeleteId(produto.id)
                    setConfirmOpen(true)
                  }}
                >
                  <Trash2 size={20} />
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* MODAIS */}

      {modalOpen && (
        <ProdutoModal
          produto={selected}
          onClose={() => setModalOpen(false)}
        />
      )}

      {estoqueProduto && (
        <EstoqueModal
          produto={estoqueProduto}
          onClose={() => setEstoqueProduto(null)}
        />
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Excluir produto"
        description="Tem certeza que deseja excluir este produto?"
        confirmText="Excluir"

        loading={deleteMutation.isPending}

        onCancel={() => {
          setConfirmOpen(false)
          setDeleteId(null)
        }}

        onConfirm={() => {
          if (deleteId !== null) {
            deleteMutation.mutate(deleteId)
          }
        }}
      />

    </div>

  )

}