import { useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query"
import { obterAgendamentosPublico } from "../../core/api/services/agendamento.service"
import type { EmpresaPublicoDTO } from "../../core/types/public/empresa-publico"

import { useState } from "react"

import ServicoSelector from "./ServicoSelector"
import FuncionarioSelector from "./FuncionarioSelector"
import DiaSelector from "./DiaSelector"
import HorarioSelector from "./HorarioSelector"
import DadosClienteForm from "./DadosClienteForm"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function AgendaPublicaPage() {
  useDocumentTitle("Agendamento");
  const { slug } = useParams()

  const [servicoId, setServicoId] = useState<number | null>(null)
  const [funcionarioId, setFuncionarioId] = useState<number | null>(null)
  const [dia, setDia] = useState<Date | null>(null)
  const [horario, setHorario] = useState<string | null>(null)

  const { data, isLoading } = useQuery<EmpresaPublicoDTO>({
    queryKey: ["empresaPublica", slug],
    queryFn: () => obterAgendamentosPublico(slug!)
  })

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-neutral-300">
        Carregando...
      </div>
    )

  if (!data)
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-neutral-300">
        Empresa não encontrada
      </div>
    )

  const perfil = data.perfil
  const cor = perfil?.corPrimaria || "#C89B3C"

  function voltarEtapa() {

    if (horario) return setHorario(null)
    if (dia) return setDia(null)
    if (funcionarioId) return setFuncionarioId(null)
    if (servicoId) return setServicoId(null)

  }

  function abrirWhatsapp() {

    if (!perfil?.whatsApp) return

    const telefone = perfil.whatsApp.replace(/\D/g, "")

    window.open(`https://wa.me/${telefone}`, "_blank")

  }

  function abrirInstagram() {

    if (!perfil?.instagram) return

    const user = perfil.instagram.replace("@", "")

    window.open(`https://instagram.com/${user}`, "_blank")

  }

  return (

    <div className="min-h-screen bg-neutral-950 flex justify-center p-6">

      <div className="w-full max-w-xl bg-neutral-900 rounded-2xl shadow-xl border border-neutral-800 overflow-hidden">

        {/* CAPA */}

        <div
          style={{
            backgroundColor: cor,
            backgroundImage: perfil?.capaUrl
              ? `url(${perfil.capaUrl})`
              : undefined
          }}
          className="h-44 bg-cover bg-center"
        />

        {/* HEADER */}

        <div className="flex flex-col items-center -mt-14 p-6">

          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-neutral-900 bg-neutral-800">
 
            {perfil?.logoUrl && (

              <img
                src={`${perfil.logoUrl}`}
                className="w-full h-full object-cover"
              />

            )}

          </div>

          <h1 className="text-xl font-bold mt-3 text-white">
            {data.nome}
          </h1>

          {perfil?.descricao && (

            <p className="text-sm text-neutral-400 text-center mt-2 max-w-sm">
              {perfil.descricao}
            </p>

          )}

          {/* REDES */}

          {(perfil?.instagram || perfil?.whatsApp) && (

            <div className="flex gap-4 mt-4">

              {perfil?.instagram && (

                <button
                  onClick={abrirInstagram}
                  className="text-sm px-4 py-2 rounded-lg border border-neutral-700 text-neutral-200 hover:bg-neutral-800"
                >
                  Instagram
                </button>

              )}

              {perfil?.whatsApp && (

                <button
                  onClick={abrirWhatsapp}
                  style={{ backgroundColor: cor }}
                  className="text-white text-sm px-4 py-2 rounded-lg"
                >
                  WhatsApp
                </button>

              )}

            </div>

          )}

        </div>

        {/* CONTEÚDO */}

        <div className="p-6 space-y-6">

          {(servicoId || funcionarioId || dia || horario) && (

            <button
              onClick={voltarEtapa}
              className="text-sm text-neutral-400 hover:text-white"
            >
              ← Voltar
            </button>

          )}

          {!servicoId && (

            <ServicoSelector
              servicos={data.servicos}
              onSelect={setServicoId}
              cor={cor}
            />

          )}

          {servicoId && !funcionarioId && (

            <FuncionarioSelector
              funcionarios={data.funcionarios}
              onSelect={setFuncionarioId}
              cor={cor}
            />

          )}

          {servicoId && funcionarioId && !dia && (

            <DiaSelector
              onSelect={setDia}
              cor={cor}
            />

          )}

          {servicoId && funcionarioId && dia && !horario && (

            <HorarioSelector
              slugEmpresa={data.slug}
              funcionarioId={funcionarioId}
              servicoId={servicoId}
              dia={dia}
              onSelect={setHorario}
              cor={cor}
            />

          )}

          {servicoId && funcionarioId && dia && horario && (

            <DadosClienteForm
              slug={data.slug}
              servicoId={servicoId}
              funcionarioId={funcionarioId}
              dia={dia}
              horario={horario}
              cor={cor}
            />

          )}

        </div>

      </div>

    </div>

  )

}