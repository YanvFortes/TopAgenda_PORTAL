import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { PatternFormat } from "react-number-format"

import { perfilSchema } from "./perfil.schema"
import type { PerfilFormData } from "./perfil.schema"

import { useQuery, useMutation } from "@tanstack/react-query"

import {
  obterPerfil,
  salvarPerfil
} from "../../core/api/services/perfil.service"

import {
  obterEmpresa,
  
} from "../../core/api/services/empresa.service"

import { toast } from "react-hot-toast"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"
import { Building2 } from "lucide-react"
import EmpresaModal from "./empresa/EmpresaModal"

// ─── Página de Perfil ─────────────────────────────────────────────────────────

export default function PerfilPage() {

  useDocumentTitle("Perfil")

  const [logoPreview, setLogoPreview] = useState<string>()
  const [capaPreview, setCapaPreview] = useState<string>()
  const [empresaModalAberto, setEmpresaModalAberto] = useState(false)

  const inputClass =
    "w-full rounded-xl border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C89B3C] transition"

  const {
    register,
    handleSubmit,
    setValue,
    watch
  } = useForm<PerfilFormData>({
    resolver: zodResolver(perfilSchema)
  })

  const { data } = useQuery({
    queryKey: ["perfil"],
    queryFn: obterPerfil
  })

  const { data: empresa } = useQuery({
    queryKey: ["empresa"],
    queryFn: obterEmpresa
  })

  useEffect(() => {

    if (!data) return

    setValue("descricao", data.descricao)
    setValue("instagram", data.instagram)
    setValue("whatsApp", data.whatsApp)
    setValue("corPrimaria", data.corPrimaria)

    setLogoPreview(data.logoUrl)
    setCapaPreview(data.capaUrl)

  }, [data])

  const mutation = useMutation({
    mutationFn: salvarPerfil,

    onSuccess: () => {
      toast.success("Perfil salvo!")
    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

  const onSubmit = (data: PerfilFormData) => {
    mutation.mutate(data)
  }

  const cor = watch("corPrimaria") || "#C89B3C"

  const urlAgenda = empresa?.slug
    ? `https://topagendabr.com/agenda/${empresa.slug}`
    : ""

  function copiarLink() {

    if (!urlAgenda) return

    navigator.clipboard.writeText(urlAgenda)

    toast.success("Link copiado!")

  }

  return (

    <>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* EDITOR */}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-zinc-800"
        >

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              Editor do Perfil
            </h2>

            <button
              type="button"
              onClick={() => setEmpresaModalAberto(true)}
              className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-gray-300 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
            >
              <Building2 size={15} />
              Dados da empresa
            </button>

          </div>

          {/* CAPA */}

          <div>

            <label className="block mb-2 text-sm font-medium">
              Foto de capa
            </label>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className={inputClass}
              onChange={(e) => {

                const file = e.target.files?.[0]

                if (!file) return

                setCapaPreview(URL.createObjectURL(file))

                setValue("capaFile", file)

              }}
            />

          </div>

          {/* LOGO */}

          <div>

            <label className="block mb-2 text-sm font-medium">
              Logo
            </label>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className={inputClass}
              onChange={(e) => {

                const file = e.target.files?.[0]

                if (!file) return

                setLogoPreview(URL.createObjectURL(file))

                setValue("logoFile", file)

              }}
            />

          </div>

          {/* DESCRIÇÃO */}

          <div>

            <label className="block mb-2 text-sm font-medium">
              Descrição
            </label>

            <textarea
              {...register("descricao")}
              placeholder="A melhor barbearia da região..."
              rows={4}
              className={inputClass}
            />

          </div>

          {/* INSTAGRAM */}

          <div>

            <label className="block mb-2 text-sm font-medium">
              Instagram
            </label>

            <input
              {...register("instagram")}
              placeholder="@minhabarbearia"
              className={inputClass}
            />

          </div>

          {/* WHATSAPP */}

          <div>

            <label className="block mb-2 text-sm font-medium">
              WhatsApp
            </label>

            <PatternFormat
              format="(##) #####-####"
              placeholder="(51) 99999-9999"
              value={watch("whatsApp")}
              onValueChange={(values) => setValue("whatsApp", values.value)}
              className={inputClass}
            />

          </div>

          {/* COR */}

          <div>

            <label className="block mb-2 text-sm font-medium">
              Cor principal
            </label>

            <input
              type="color"
              {...register("corPrimaria")}
              className="w-16 h-10 rounded-lg border dark:border-zinc-700"
            />

          </div>

          <button
            type="submit"
            className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white py-3 rounded-xl font-medium transition"
          >
            Salvar alterações
          </button>

        </form>

        {/* PREVIEW + LINK */}

        <div className="space-y-6">

          {/* PREVIEW */}

          <div className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm border border-gray-200 dark:border-zinc-800">

            {/* CAPA */}

            <div
              style={{
                backgroundColor: cor,
                backgroundImage: capaPreview
                  ? `url(${capaPreview})`
                  : undefined
              }}
              className="h-44 bg-cover bg-center"
            />

            {/* CONTEÚDO */}

            <div className="flex flex-col items-center -mt-14 p-6">

              <div className="w-28 h-28 bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden border-4 border-white dark:border-zinc-900">

                {logoPreview && (
                  <img
                    src={logoPreview}
                    className="w-full h-full object-cover"
                  />
                )}

              </div>

              <h3 className="text-xl font-semibold mt-4">
                {empresa?.nome || "Minha Barbearia"}
              </h3>

              <p className="text-sm opacity-70 text-center mt-2 max-w-sm">
                {watch("descricao") ||
                  "Adicione uma descrição da sua barbearia"}
              </p>

              <button
                style={{ backgroundColor: cor }}
                className="text-white px-8 py-3 rounded-xl mt-6 font-medium shadow-sm hover:opacity-90 transition"
              >
                Agendar horário
              </button>

            </div>

          </div>

          {/* LINK DA AGENDA */}

          {empresa?.slug && (

            <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-gray-200 dark:border-zinc-800">

              <h3 className="text-sm font-semibold mb-2">
                Link da sua agenda
              </h3>

              <p className="text-xs opacity-70 mb-3">
                Compartilhe este link com seus clientes para agendar horários.
              </p>

              <div className="flex gap-2">

                <input
                  readOnly
                  value={urlAgenda}
                  className="flex-1 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 px-3 py-2 text-sm"
                />

                <button
                  onClick={copiarLink}
                  className="px-4 py-2 text-sm rounded-lg bg-[#C89B3C] text-white hover:bg-[#B88A2F]"
                >
                  Copiar
                </button>

                <a
                  href={urlAgenda}
                  target="_blank"
                  className="px-4 py-2 text-sm rounded-lg border border-gray-300 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800"
                >
                  Abrir
                </a>

              </div>

            </div>

          )}

        </div>

      </div>

      {/* MODAL EMPRESA */}

      {empresaModalAberto && empresa && (
        <EmpresaModal
          empresa={empresa}
          onClose={() => setEmpresaModalAberto(false)}
        />
      )}

    </>

  )
}