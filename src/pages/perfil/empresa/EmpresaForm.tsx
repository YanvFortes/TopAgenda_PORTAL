import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { PatternFormat } from "react-number-format"
import { Search } from "lucide-react"

import { empresaSchema } from "./empresa.schema"
import type { EmpresaFormData } from "./empresa.schema"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { editarEmpresa } from "../../../core/api/services/empresa.service"
import { buscarCep } from "../../../core/api/services/cep.service"

import { toast } from "react-hot-toast"

interface Props {
  empresa: any
  onSuccess: () => void
}

export default function EmpresaForm({ empresa, onSuccess }: Props) {

  const queryClient = useQueryClient()
  const [cepLoading, setCepLoading] = useState(false)
  const [cepValue, setCepValue] = useState(empresa?.cep ?? "")

  const { register, handleSubmit, setValue, formState: { errors } } =
    useForm<EmpresaFormData>({
      resolver: zodResolver(empresaSchema),
      defaultValues: {
        nome: empresa?.nome ?? "",
        cnpj: empresa?.cnpj ?? "",
        telefone: empresa?.telefone ?? "",
        endereco: empresa?.endereco ?? "",
        cidade: empresa?.cidade ?? "",
        estado: empresa?.estado ?? "",
        cep: empresa?.cep ?? "",
      },
    })

  const mutation = useMutation({

    mutationFn: (data: EmpresaFormData) =>
      editarEmpresa({ ...empresa, ...data }),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["empresa"] })
      toast.success("Empresa atualizada!")
      onSuccess()
    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

  async function handleBuscarCep() {

    const cepLimpo = cepValue.replace(/\D/g, "")

    if (cepLimpo.length !== 8) {
      toast.error("CEP inválido")
      return
    }

    setCepLoading(true)
    const result = await buscarCep(cepLimpo)
    setCepLoading(false)

    if (!result) {
      toast.error("CEP não encontrado")
      return
    }

    setValue("endereco", result.street)
    setValue("cidade", result.city)
    setValue("estado", result.state)

    toast.success("Endereço preenchido!")

  }

  const input =
    "w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition text-sm"

  const label = "block text-xs font-medium text-gray-600 dark:text-zinc-300 mb-1"

  return (

    <form
      onSubmit={handleSubmit((d) => mutation.mutate(d))}
      className="space-y-3"
    >

      {/* Nome */}
      <div>
        <label className={label}>Nome</label>
        <input {...register("nome")} className={input} />
        {errors.nome && (
          <p className="text-red-500 text-xs mt-0.5">{errors.nome.message}</p>
        )}
      </div>

      {/* CNPJ + Telefone */}
      <div className="grid grid-cols-2 gap-3">

        <div>
          <label className={label}>CNPJ</label>
          <PatternFormat
            format="##.###.###/####-##"
            defaultValue={empresa?.cnpj}
            onValueChange={(v) => setValue("cnpj", v.value)}
            className={input}
          />
        </div>

        <div>
          <label className={label}>Telefone</label>
          <PatternFormat
            format="(##) #####-####"
            defaultValue={empresa?.telefone}
            onValueChange={(v) => setValue("telefone", v.value)}
            className={input}
          />
          {errors.telefone && (
            <p className="text-red-500 text-xs mt-0.5">{errors.telefone.message}</p>
          )}
        </div>

      </div>

      {/* CEP com lupa */}
      <div>
        <label className={label}>CEP</label>
        <div className="relative">
          <PatternFormat
            format="#####-###"
            defaultValue={empresa?.cep}
            onValueChange={(v) => {
              setCepValue(v.value)
              setValue("cep", v.value)
            }}
            className="w-full pl-3 pr-10 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition text-sm"
          />
          <button
            type="button"
            onClick={handleBuscarCep}
            disabled={cepLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#C89B3C] transition disabled:opacity-50"
          >
            <Search size={16} />
          </button>
        </div>
      </div>

      {/* Endereço */}
      <div>
        <label className={label}>Endereço</label>
        <input {...register("endereco")} className={input} />
      </div>

      {/* Cidade + Estado */}
      <div className="grid grid-cols-3 gap-3">

        <div className="col-span-2">
          <label className={label}>Cidade</label>
          <input {...register("cidade")} className={input} />
        </div>

        <div>
          <label className={label}>Estado</label>
          <input {...register("estado")} maxLength={2} className={input} />
        </div>

      </div>

      {/* Botão */}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white py-2 rounded-lg transition font-medium text-sm"
      >
        {mutation.isPending ? "Salvando..." : "Salvar"}
      </button>

    </form>

  )

}