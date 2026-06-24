import { useState } from "react"

import { useMutation } from "@tanstack/react-query"
import { PatternFormat } from "react-number-format"
import { CheckCircle } from "lucide-react"

import { cadastrarAgendamentosPublico } from "../../core/api/services/agendamento.service"

interface Props {
  slug: string
  servicoId: number
  funcionarioId: number
  dia: Date
  horario: string
  cor: string
}

export default function DadosClienteForm({
  slug,
  servicoId,
  funcionarioId,
  dia,
  horario,
  cor
}: Props) {

  const [nome, setNome] = useState("")
  const [telefone, setTelefone] = useState("")
  const [email, setEmail] = useState("")

  const mutation = useMutation({
    mutationFn: cadastrarAgendamentosPublico
  })

  function submit() {

    const [h, m] = horario.split(":")

    const inicio = new Date(dia)

    inicio.setHours(Number(h))
    inicio.setMinutes(Number(m))

    mutation.mutate({
      slugEmpresa: slug,
      funcionarioId,
      servicoId,
      inicio: inicio.toISOString(),
      nomeCliente: nome,
      telefoneCliente: telefone,
      emailCliente: email
    })

  }

  const inputClass =
    "w-full border border-neutral-700 bg-neutral-900 text-white rounded-xl p-3 placeholder-neutral-500 focus:outline-none focus:ring-2"

  // Tela de sucesso
  if (mutation.isSuccess) {
    return (
      <div className="flex flex-col items-center text-center space-y-4 py-6">

        <CheckCircle size={56} style={{ color: cor }} />

        <h2 className="text-xl font-bold text-white">
          Agendamento confirmado!
        </h2>

        <p className="text-neutral-400 text-sm max-w-xs">
          Seu horário foi reservado com sucesso.
          {email && (
            <> Aguarde a confirmação no seu e-mail.</>
          )}
        </p>

        <div className="bg-neutral-800 border border-neutral-700 rounded-xl px-6 py-4 text-sm text-neutral-300 space-y-1 w-full">

          <p>
            <span className="text-neutral-500">Data: </span>
            {dia.toLocaleDateString("pt-BR")}
          </p>

          <p>
            <span className="text-neutral-500">Horário: </span>
            {horario}
          </p>

          <p>
            <span className="text-neutral-500">Nome: </span>
            {nome}
          </p>

        </div>

      </div>
    )
  }

  return (

    <div className="space-y-4">

      <input
        placeholder="Seu nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        className={inputClass}
      />

      <PatternFormat
        format="(##) #####-####"
        placeholder="Telefone"
        value={telefone}
        onValueChange={(values) => setTelefone(values.value)}
        className={inputClass}
      />

      <input
        placeholder="Email (opcional)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputClass}
      />

      <button
        onClick={submit}
        disabled={mutation.isPending}
        style={{ backgroundColor: cor }}
        className="w-full text-white rounded-xl p-3 font-medium transition disabled:opacity-60"
      >
        {mutation.isPending ? "Aguarde..." : "Confirmar agendamento"}
      </button>

    </div>

  )

}