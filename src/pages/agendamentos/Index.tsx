import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import timeGridPlugin from "@fullcalendar/timegrid"
import interactionPlugin from "@fullcalendar/interaction"
import ptBrLocale from "@fullcalendar/core/locales/pt-br"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import {
  obterAgendaPeriodo,
  reagendarAgendamento,
} from "../../core/api/services/agendamento.service"

import {
  listarFuncionarios,
} from "../../core/api/services/funcionario.service"

import {
  listarServicos,
} from "../../core/api/services/servico.service"

import { useState } from "react"
import { formatISO } from "date-fns"

import AgendamentoModal from "./AgendamentoModal"

import type { AgendamentoDTO } from "../../core/types/entities/agendamento"
import type { EventInput } from "@fullcalendar/core"

import AgendamentoEventMenu from "./AgendaEventMenu"

import { statusColor, statusLabel } from "./agendamentoStatus"

import { StatusAgendamento } from "../../core/types/enums/enums"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

const isMobile = window.innerWidth < 640

export default function AgendamentosPage() {

  useDocumentTitle("Agendamentos")
  const queryClient = useQueryClient()

  const [range, setRange] = useState({
    start: new Date(),
    end: new Date(),
  })

  const [modal, setModal] = useState<{
    inicio: Date
    fim: Date
  } | null>(null)

  const [filtros, setFiltros] = useState<{
    funcionarioId?: number
    servicoId?: number
  }>({})

  // FUNCIONÁRIOS
  const { data: funcionariosData } = useQuery({
    queryKey: ["funcionarios"],
    queryFn: () =>
      listarFuncionarios({
        page: 1,
        pageSize: 200,
      }),
  })

  const funcionarios = funcionariosData?.items ?? []

  // SERVIÇOS
  const { data: servicosPaged } = useQuery({
    queryKey: ["servicos"],
    queryFn: () =>
      listarServicos({
        page: 1,
        pageSize: 200,
      }),
  })

  const servicos = servicosPaged?.items ?? []

  // AGENDA
  const { data } = useQuery({
    queryKey: ["agenda", range, filtros],
    queryFn: () =>
      obterAgendaPeriodo({
        dataInicio: formatISO(range.start),
        dataFim: formatISO(range.end),
        funcionarioId: filtros.funcionarioId,
        servicoId: filtros.servicoId,
      }),
  })

  const reagendarMutation = useMutation({
    mutationFn: ({
      id,
      inicio,
      fim,
    }: {
      id: number
      inicio: string
      fim: string
    }) => reagendarAgendamento(id, inicio, fim),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agenda"] })
    },
  })

  const eventos: EventInput[] =
    data?.map((a: AgendamentoDTO) => ({
      id: String(a.id),
      title: `${a.servicoNome} • ${a.clienteNome}`,
      start: a.inicio,
      end: a.fim,

      backgroundColor: "#C89B3C",

      extendedProps: {
        funcionario: a.funcionarioNome,
        cliente: a.clienteNome,
        servico: a.servicoNome,
        status: a.status,
        valor: a.valorServico,
      },
    })) ?? []

  function abrirModal(inicio: Date, fim: Date) {
    setModal({ inicio, fim })
  }

  return (

    <div className="space-y-4">

      {/* FILTROS */}

      <div className="flex flex-col sm:flex-row gap-3">

        <select
          value={filtros.funcionarioId ?? ""}
          className="border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 bg-white dark:bg-zinc-800 text-sm"
          onChange={(e) =>
            setFiltros((f) => ({
              ...f,
              funcionarioId: e.target.value
                ? Number(e.target.value)
                : undefined,
            }))
          }
        >

          <option value="">Todos os funcionários</option>

          {funcionarios.map((f: any) => (
            <option key={f.id} value={f.id}>
              {f.nome}
            </option>
          ))}

        </select>

        <select
          value={filtros.servicoId ?? ""}
          className="border border-gray-300 dark:border-zinc-700 rounded-lg px-3 py-2 bg-white dark:bg-zinc-800 text-sm"
          onChange={(e) =>
            setFiltros((f) => ({
              ...f,
              servicoId: e.target.value
                ? Number(e.target.value)
                : undefined,
            }))
          }
        >

          <option value="">Todos os serviços</option>

          {servicos.map((s: any) => (
            <option key={s.id} value={s.id}>
              {s.nome}
            </option>
          ))}

        </select>

        {isMobile && (
          <button
            onClick={() => {
              const inicio = new Date()
              inicio.setMinutes(0, 0, 0)
              const fim = new Date(inicio)
              fim.setMinutes(30)
              abrirModal(inicio, fim)
            }}
            className="bg-[#C89B3C] hover:bg-[#B88A2F] text-white px-4 py-2 rounded-lg text-sm font-medium transition"
          >
            + Novo Agendamento
          </button>
        )}

      </div>

      {/* CALENDÁRIO */}

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl shadow-sm p-6">

        <FullCalendar
          locale={ptBrLocale}
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}

          initialView={isMobile ? "timeGridDay" : "timeGridWeek"}

          slotMinTime="08:00:00"
          slotMaxTime="22:00:00"

          slotDuration="00:15:00"
          slotLabelInterval="00:15:00"
          snapDuration="00:15:00"

          allDaySlot={false}
          nowIndicator

          editable
          eventDurationEditable

          longPressDelay={300}
          eventLongPressDelay={300}
          selectLongPressDelay={300}

          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: isMobile
              ? "timeGridDay,timeGridWeek"
              : "dayGridMonth,timeGridWeek,timeGridDay",
          }}

          buttonText={{
            today: "Hoje",
            month: "Mês",
            week: "Semana",
            day: "Dia",
          }}

          events={eventos}

          eventContent={(info) => {

            const props = info.event.extendedProps as {
              funcionario: string
              cliente: string
              servico: string
              status: StatusAgendamento
            }

            const start = info.event.start
            const end = info.event.end
            const duracaoMin = start && end
              ? (end.getTime() - start.getTime()) / 60000
              : 60

            // Card compacto em duas colunas para eventos curtos (≤ 20min)
            if (duracaoMin <= 20) {
              return (
                <div className="relative flex h-full overflow-hidden text-[9px] leading-tight p-0.5 gap-1">

                  <AgendamentoEventMenu id={Number(info.event.id)} />

                  {/* Coluna esquerda: horário, serviço, cliente */}
                  <div className="flex flex-col justify-center min-w-0 flex-1">
                    <span className="font-semibold opacity-80 truncate">
                      {info.timeText}
                    </span>
                    <span className="font-semibold truncate">
                      {props.servico}
                    </span>
                    <span className="opacity-90 truncate">
                      {props.cliente}
                    </span>
                  </div>

                  {/* Coluna direita: funcionário, status */}
                  <div className="flex flex-col justify-center items-end min-w-0 shrink-0 max-w-[40%]">
                    <span className="opacity-70 truncate text-right w-full">
                      {props.funcionario}
                    </span>
                    <span className={`px-1 py-px rounded-full truncate text-right w-full ${statusColor(props.status)}`}>
                      {statusLabel(props.status)}
                    </span>
                  </div>

                </div>
              )
            }

            // Card normal para eventos maiores
            return (
              <div className="relative text-xs leading-tight p-1 h-full">

                <AgendamentoEventMenu id={Number(info.event.id)} />

                <div className="text-[10px] font-semibold opacity-80">
                  {info.timeText}
                </div>

                <div className="font-semibold">
                  {props.servico}
                </div>

                <div className="opacity-90">
                  {props.cliente}
                </div>

                <div className="opacity-70 text-[10px]">
                  {props.funcionario}
                </div>

                <div className="mt-1">
                  <span
                    className={`text-[9px] px-2 py-[2px] rounded-full ${statusColor(props.status)}`}
                  >
                    {statusLabel(props.status)}
                  </span>
                </div>

              </div>
            )

          }}

          selectable
          selectMirror

          datesSet={(arg) => {
            setRange({
              start: arg.start,
              end: arg.end,
            })
          }}

          select={(info) => {
            abrirModal(info.start, info.end)
          }}

          dateClick={(info) => {

            if (info.view.type === "dayGridMonth") {

              const inicio = new Date(info.date)
              inicio.setHours(6, 0, 0)

              const fim = new Date(inicio)
              fim.setMinutes(inicio.getMinutes() + 30)

              abrirModal(inicio, fim)

            } else if (isMobile) {

              const inicio = new Date(info.date)
              const fim = new Date(inicio)
              fim.setMinutes(inicio.getMinutes() + 30)

              abrirModal(inicio, fim)

            }

          }}

          eventDrop={(info) => {

            const id = Number(info.event.id)

            const inicio = info.event.start?.toISOString()
            const fim = info.event.end?.toISOString()

            if (!inicio || !fim) {
              info.revert()
              return
            }

            reagendarMutation.mutate(
              { id, inicio, fim },
              {
                onError: () => info.revert(),
              }
            )

          }}

          eventResize={(info) => {

            const id = Number(info.event.id)

            const inicio = info.event.start?.toISOString()
            const fim = info.event.end?.toISOString()

            if (!inicio || !fim) {
              info.revert()
              return
            }

            reagendarMutation.mutate(
              { id, inicio, fim },
              {
                onError: () => info.revert(),
              }
            )

          }}

          height="auto"
        />

      </div>

      {modal && (

        <AgendamentoModal
          inicio={modal.inicio}
          fim={modal.fim}
          onClose={() => setModal(null)}
        />

      )}

    </div>

  )

}