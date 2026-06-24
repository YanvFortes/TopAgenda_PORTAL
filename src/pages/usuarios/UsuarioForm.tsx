import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  cadastrarUsuario,
  editarUsuario
} from "../../core/api/services/usuario.service"

import { toast } from "react-hot-toast"

import EmpresaSelector from "../../components/ui/EmpresaSelector"

import { usuarioSchema } from "./usuario.schema"
import type { UsuarioFormData } from "./usuario.schema"

import { PatternFormat } from "react-number-format"

import { useState } from "react"

interface Props {
  usuario?: any
  onSuccess: () => void
}

export default function UsuarioForm({ usuario, onSuccess }: Props) {

  const queryClient = useQueryClient()

  const [novaEmpresa, setNovaEmpresa] = useState(true)
  const [selectedEmpresaId, setSelectedEmpresaId] = useState<number | undefined>(undefined)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { }
  } = useForm<UsuarioFormData>({
    resolver: zodResolver(usuarioSchema) as any,

    defaultValues: {
      nome: usuario?.nome ?? "",
      email: usuario?.email ?? "",
      senha: "",
      cpf: usuario?.cpf ?? "",
      telefone: usuario?.telefone ?? "",
      tipoUsuarioId: usuario?.tipoUsuarioId ?? 2
    }
  })

  const mutation = useMutation({

    mutationFn: (data: UsuarioFormData) => {

      const payload = {

        ...data,

        nomeEmpresa: data.nomeEmpresa ?? "",
        cnpj: data.cnpj ?? "",
        endereco: data.endereco ?? "",
        cidade: data.cidade ?? "",
        estado: data.estado ?? "",
        cep: data.cep ?? "",
        telefoneEmpresa: data.telefoneEmpresa ?? ""

      }

      if (usuario)
        return editarUsuario(usuario.id, payload)

      return cadastrarUsuario(payload)

    },

    onSuccess: () => {

      queryClient.invalidateQueries({
        queryKey: ["usuarios"]
      })

      toast.success(usuario ? "Usuário atualizado!" : "Usuário criado!")

      onSuccess()

    },

    // onError removido — interceptor do axios já exibe a mensagem do backend

  })

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  function submit(data: UsuarioFormData) {

    const payload = {
      ...data,

      nomeEmpresa: data.nomeEmpresa ?? "",
      cnpj: data.cnpj ?? "",
      endereco: data.endereco ?? "",
      cidade: data.cidade ?? "",
      estado: data.estado ?? "",
      cep: data.cep ?? "",
      telefoneEmpresa: data.telefoneEmpresa ?? ""
    }

    mutation.mutate(payload)

  }

  return (

    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-6"
    >

      <div className="grid grid-cols-2 gap-6">

        {/* ================= USUARIO ================= */}

        <div className="space-y-4">

          <h3 className="font-semibold text-gray-700 dark:text-zinc-300">
            Usuário
          </h3>

          <input
            {...register("nome")}
            placeholder="Nome"
            className={input}
          />

          <input
            {...register("email")}
            placeholder="Email"
            className={input}
          />

          <input
            type="password"
            {...register("senha")}
            placeholder="Senha"
            className={input}
          />

          {/* CPF */}

          <PatternFormat
            format="###.###.###-##"
            placeholder="CPF"
            value={usuario?.cpf}
            onValueChange={(v) => setValue("cpf", v.value)}
            className={input}
          />

          {/* TELEFONE */}

          <PatternFormat
            format="(##) #####-####"
            placeholder="Telefone"
            value={usuario?.telefone}
            onValueChange={(v) => setValue("telefone", v.value)}
            className={input}
          />

          <select
            {...register("tipoUsuarioId", { valueAsNumber: true })}
            className={input}
          >
            <option value={1}>Administrador</option>
            <option value={2}>Usuário</option>
          </select>

          {/* Empresa tipo */}

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() => setNovaEmpresa(false)}
              className={`p-3 rounded-lg border transition text-sm font-medium

              ${!novaEmpresa
                  ? "bg-[#C89B3C] text-white border-[#C89B3C]"
                  : "border-gray-300 dark:border-zinc-700"}
              `}
            >
              Já existe
            </button>

            <button
              type="button"
              onClick={() => setNovaEmpresa(true)}
              className={`p-3 rounded-lg border transition text-sm font-medium

              ${novaEmpresa
                  ? "bg-[#C89B3C] text-white border-[#C89B3C]"
                  : "border-gray-300 dark:border-zinc-700"}
              `}
            >
              Nova empresa
            </button>

          </div>

        </div>


        {/* ================= EMPRESA ================= */}

        <div className="space-y-4">

          <h3 className="font-semibold text-gray-700 dark:text-zinc-300">
            Empresa
          </h3>

          {/* Empresa existente */}

          {!novaEmpresa && (

            <EmpresaSelector
              selectedId={selectedEmpresaId}
              onSelect={(empresa) => {
                setValue("empresaId", empresa.id)
                setValue("nomeEmpresa", empresa.nome)
                setValue("cnpj", empresa.cnpj)
                setValue("endereco", empresa.endereco)
                setValue("cidade", empresa.cidade)
                setValue("estado", empresa.estado)
                setValue("cep", empresa.cep)
                setValue("telefoneEmpresa", empresa.telefone)
                setSelectedEmpresaId(empresa.id)
              }}
            />

          )}

          {/* Nova empresa */}

          {novaEmpresa && (

            <>

              <input
                {...register("nomeEmpresa")}
                placeholder="Nome da empresa"
                className={input}
              />

              <PatternFormat
                format="##.###.###/####-##"
                placeholder="CNPJ"
                onValueChange={(v) => setValue("cnpj", v.value)}
                className={input}
              />

              <PatternFormat
                format="(##) #####-####"
                placeholder="Telefone empresa"
                onValueChange={(v) => setValue("telefoneEmpresa", v.value)}
                className={input}
              />

              <input
                {...register("endereco")}
                placeholder="Endereço"
                className={input}
              />

              <div className="grid grid-cols-2 gap-3">

                <input
                  {...register("cidade")}
                  placeholder="Cidade"
                  className={input}
                />

                <input
                  {...register("estado")}
                  placeholder="Estado"
                  className={input}
                />

              </div>

              <PatternFormat
                format="#####-###"
                placeholder="CEP"
                onValueChange={(v) => setValue("cep", v.value)}
                className={input}
              />

            </>

          )}

        </div>

      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-[#C89B3C] hover:bg-[#B88A2F] text-white py-2.5 rounded-lg transition font-medium"
      >
        {mutation.isPending ? "Salvando..." : "Salvar"}
      </button>

    </form>

  )

}