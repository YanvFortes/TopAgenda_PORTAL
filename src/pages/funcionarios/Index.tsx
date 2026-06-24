import { useState, useEffect } from "react"
import { DataGrid } from "@mui/x-data-grid"
import type { GridColDef, GridPaginationModel } from "@mui/x-data-grid"

import DisponibilidadeModal from "./disponibilidade/DisponibilidadeModal"
import BloqueioModal from "./bloqueio/BloqueioModal"

import { Clock, Ban, Plus, Pencil, Trash2, Users } from "lucide-react"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import {
  listarFuncionarios,
  deletarFuncionario,
} from "../../core/api/services/funcionario.service"

import FuncionarioModal from "./FuncionarioModal"
import ConfirmDialog from "../../components/ui/ConfirmDialog"

import { toast } from "react-hot-toast"

import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

import { ptBRDataGrid } from "../../core/utils/datagridLocale"

import { useTheme } from "@mui/material/styles"
import useMediaQuery from "@mui/material/useMediaQuery"

export default function FuncionariosPage() {

  useDocumentTitle("Funcionários")

  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"))

  const queryClient = useQueryClient()

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  const [modalOpen, setModalOpen] = useState(false)
  const [selected, setSelected] = useState<any>(null)

  const [disponibilidadeOpen, setDisponibilidadeOpen] = useState(false)
  const [bloqueioOpen, setBloqueioOpen] = useState(false)

  const [agendaFuncionarioId, setAgendaFuncionarioId] = useState<number | null>(null)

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

    queryKey: ["funcionarios", paginationModel, debouncedSearch],

    queryFn: () =>
      listarFuncionarios({
        page: paginationModel.page + 1,
        pageSize: paginationModel.pageSize,
        search: debouncedSearch
      }),

  })

  const deleteMutation = useMutation({

    mutationFn: deletarFuncionario,

    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: ["funcionarios"] })

      toast.success("Funcionário excluído!")

      setConfirmOpen(false)
      setDeleteId(null)

    },

    onError: () => {

      toast.error("Erro ao excluir funcionário")

    },

  })

  const columns: GridColDef[] = [

    { field: "nome", headerName: "Nome", flex: 1 },

    { field: "funcao", headerName: "Função", flex: 1 },

    {
      field: "ativo",
      headerName: "Status",
      flex: 1,

      renderCell: (params) => (
        <span
          className={
            params.value
              ? "text-green-600 font-medium"
              : "text-red-500 font-medium"
          }
        >
          {params.value ? "Ativo" : "Inativo"}
        </span>
      ),
    },

    {
      field: "acoes",
      headerName: "Ações",
      width: 180,
      sortable: false,

      renderCell: (params) => (

        <div className="flex gap-3 mt-3">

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

          <button
            className="text-green-600 hover:scale-110 transition"
            onClick={() => {
              setAgendaFuncionarioId(params.row.id)
              setDisponibilidadeOpen(true)
            }}
          >
            <Clock size={18} />
          </button>

          <button
            className="text-yellow-600 hover:scale-110 transition"
            onClick={() => {
              setAgendaFuncionarioId(params.row.id)
              setBloqueioOpen(true)
            }}
          >
            <Ban size={18} />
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
          <Users size={22} />
          Funcionários
        </h1>

        <button
          onClick={() => {
            setSelected(null)
            setModalOpen(true)
          }}
          className="flex items-center gap-2 bg-[#C89B3C] text-white px-4 py-2 rounded-lg hover:bg-[#B88A2F] transition"
        >
          <Plus size={18} />
          Novo Funcionário
        </button>

      </div>

      {/* DESKTOP */}

      {!isMobile && (

        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-4">

          {/* SEARCH */}

          <div className="flex justify-between items-center mb-4">

            <input
              placeholder="Buscar funcionário..."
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
            placeholder="Buscar funcionário..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] outline-none"
          />

          {isLoading && (
            <p className="text-center text-gray-500">Carregando...</p>
          )}

          {data?.items?.map((funcionario: any) => (

            <div
              key={funcionario.id}
              className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow p-4"
            >

              <div className="font-semibold text-lg">
                {funcionario.nome}
              </div>

              <div className="text-sm text-gray-500 mt-1">
                Função: {funcionario.funcao}
              </div>

              <div className="text-sm mt-1">

                <span
                  className={
                    funcionario.ativo
                      ? "text-green-600 font-medium"
                      : "text-red-500 font-medium"
                  }
                >
                  {funcionario.ativo ? "Ativo" : "Inativo"}
                </span>

              </div>

              <div className="flex gap-4 mt-4">

                <button
                  className="text-blue-600"
                  onClick={() => {
                    setSelected(funcionario)
                    setModalOpen(true)
                  }}
                >
                  <Pencil size={20} />
                </button>

                <button
                  className="text-red-600"
                  onClick={() => {
                    setDeleteId(funcionario.id)
                    setConfirmOpen(true)
                  }}
                >
                  <Trash2 size={20} />
                </button>

                <button
                  className="text-green-600"
                  onClick={() => {
                    setAgendaFuncionarioId(funcionario.id)
                    setDisponibilidadeOpen(true)
                  }}
                >
                  <Clock size={20} />
                </button>

                <button
                  className="text-yellow-600"
                  onClick={() => {
                    setAgendaFuncionarioId(funcionario.id)
                    setBloqueioOpen(true)
                  }}
                >
                  <Ban size={20} />
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

      {/* MODAIS */}

      {modalOpen && (
        <FuncionarioModal
          funcionario={selected}
          onClose={() => setModalOpen(false)}
        />
      )}

      {disponibilidadeOpen && agendaFuncionarioId && (
        <DisponibilidadeModal
          funcionarioId={agendaFuncionarioId}
          onClose={() => {
            setDisponibilidadeOpen(false)
            setAgendaFuncionarioId(null)
          }}
        />
      )}

      {bloqueioOpen && agendaFuncionarioId && (
        <BloqueioModal
          funcionarioId={agendaFuncionarioId}
          onClose={() => {
            setBloqueioOpen(false)
            setAgendaFuncionarioId(null)
          }}
        />
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Excluir funcionário"
        description="Tem certeza que deseja excluir este funcionário? Essa ação pode ser irreversível."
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