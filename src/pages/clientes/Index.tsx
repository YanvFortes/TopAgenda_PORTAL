import { useState, useEffect } from "react"
import { DataGrid } from "@mui/x-data-grid"
import type { GridColDef, GridPaginationModel } from "@mui/x-data-grid"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import {
  listarClientes,
  deletarCliente,
} from "../../core/api/services/cliente.service"

import ClienteModal from "./ClienteModal"
import ConfirmDialog from "../../components/ui/ConfirmDialog"

import { Plus, Pencil, Trash2, Users, Gift } from "lucide-react"

import { toast } from "react-hot-toast"

import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

import { ptBRDataGrid } from "../../core/utils/datagridLocale"
import FidelidadeClienteModal from "../fidelidade/FidelidadeModal"

import { useTheme } from "@mui/material/styles"
import useMediaQuery from "@mui/material/useMediaQuery"

export default function ClientesPage() {

  useDocumentTitle("Clientes")

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  const queryClient = useQueryClient()

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState<any>(null)

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const [fidelidadeOpen, setFidelidadeOpen] = useState(false)
  const [clienteFidelidadeId, setClienteFidelidadeId] = useState<number | null>(null)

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

    queryKey: ["clientes", paginationModel, debouncedSearch],

    queryFn: () =>
      listarClientes({
        page: paginationModel.page + 1,
        pageSize: paginationModel.pageSize,
        search: debouncedSearch
      }),

  })

  const deleteMutation = useMutation({

    mutationFn: deletarCliente,

    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: ["clientes"] })

      toast.success("Cliente excluído!")

      setConfirmOpen(false)
      setDeleteId(null)

    },

    onError: () => {

      toast.error("Erro ao excluir cliente")

    },

  })

  const columns: GridColDef[] = [

    { field: "nome", headerName: "Nome", flex: 1 },

    { field: "telefone", headerName: "Telefone", flex: 1 },

    { field: "email", headerName: "Email", flex: 1 },

    {
      field: "acoes",
      headerName: "Ações",
      width: 140,
      sortable: false,

      renderCell: (params) => (

        <div className="flex gap-3 mt-3">

          <button
            className="text-amber-600 hover:scale-110 transition"
            onClick={() => {
              setClienteFidelidadeId(params.row.id)
              setFidelidadeOpen(true)
            }}
          >
            <Gift size={18} />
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
    },

  ]

  return (

    <div className="space-y-6">

      {/* HEADER */}

      <div className="flex justify-between items-center">

        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Users size={22} />
          Clientes
        </h1>

        <button
          onClick={() => {
            setSelected(null)
            setModalOpen(true)
          }}
          className="flex items-center gap-2 bg-[#C89B3C] text-white px-4 py-2 rounded-lg hover:bg-[#B88A2F] transition"
        >
          <Plus size={18} />
          Novo Cliente
        </button>

      </div>

      {/* DESKTOP */}

      {!isMobile && (

        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-4">

          {/* SEARCH */}

          <div className="flex justify-between items-center mb-4">

            <input
              placeholder="Buscar cliente..."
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
            />

          </div>

        </div>

      )}

      {/* MOBILE */}

      {isMobile && (

        <div className="space-y-4">

          <input
            placeholder="Buscar cliente..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] outline-none"
          />

          {isLoading && (
            <p className="text-center text-gray-500">Carregando...</p>
          )}

          {data?.items?.map((cliente: any) => (

            <div
              key={cliente.id}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-4"
            >

              <div className="font-semibold text-lg">
                {cliente.nome}
              </div>

              <div className="text-sm text-gray-500 mt-1">
                📞 {cliente.telefone}
              </div>

              <div className="text-sm text-gray-500">
                📧 {cliente.email}
              </div>

              <div className="flex gap-4 mt-4">

                <button
                  className="text-amber-600"
                  onClick={() => {
                    setClienteFidelidadeId(cliente.id)
                    setFidelidadeOpen(true)
                  }}
                >
                  <Gift size={20} />
                </button>

                <button
                  className="text-blue-600"
                  onClick={() => {
                    setSelected(cliente)
                    setModalOpen(true)
                  }}
                >
                  <Pencil size={20} />
                </button>

                <button
                  className="text-red-600"
                  onClick={() => {
                    setDeleteId(cliente.id)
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
        <ClienteModal
          cliente={selected}
          onClose={() => setModalOpen(false)}
        />
      )}

      {fidelidadeOpen && clienteFidelidadeId && (

        <FidelidadeClienteModal
          clienteId={clienteFidelidadeId}
          onClose={() => {
            setFidelidadeOpen(false)
            setClienteFidelidadeId(null)
          }}
        />

      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Excluir cliente"
        description="Tem certeza que deseja excluir este cliente?"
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