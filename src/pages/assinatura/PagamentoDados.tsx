import { useLocation, useNavigate } from "react-router-dom"
import { NumericFormat, PatternFormat } from "react-number-format"
import creditCardType from "credit-card-type"
import { useState } from "react"
import { useDocumentTitle } from "../../core/hooks/useDocumentTitle"

export default function PagamentoDadosPage() {
  useDocumentTitle("Dados de Pagamento")

  const navigate = useNavigate()
  const { state } = useLocation()

  const plano = state?.plano

  const [form, setForm] = useState({
    nome: "",
    cpf: "",
    email: "",
    numeroCartao: "",
    nomeCartao: "",
    validade: "",
    cvv: "",
  })

  if (!plano) {
    navigate("/assinatura")
    return null
  }

  function detectarBandeira(numero: string) {

    const card = creditCardType(numero)

    if (!card.length)
      return ""

    return card[0].type
  }

  function formularioValido() {

    return (
      form.nome.trim().length > 3 &&
      form.cpf.length === 11 &&
      form.email.includes("@") &&
      form.numeroCartao.length >= 15 &&
      form.nomeCartao.trim().length > 3 &&
      form.validade.length === 5 &&
      form.cvv.length >= 3
    )
  }

  function continuar() {

    if (!formularioValido()) {
      alert("Preencha todos os dados do cartão.")
      return
    }

    navigate("/checkout", {
      state: {
        plano,
        pagamento: form
      }
    })
  }

  const input =
    "w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-gray-800 dark:text-white focus:ring-2 focus:ring-[#C89B3C] focus:border-[#C89B3C] outline-none transition"

  const bandeira = detectarBandeira(form.numeroCartao)

  return (

    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-6">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {/* FORM */}

        <div className="space-y-8">

          <h1 className="text-2xl font-bold text-zinc-800 dark:text-zinc-100">
            Dados de pagamento
          </h1>

          {/* Dados titular */}

          <div className="space-y-4">

            <h2 className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 uppercase tracking-wide">
              Titular
            </h2>

            <input
              placeholder="Nome completo"
              value={form.nome}
              onChange={(e) =>
                setForm({ ...form, nome: e.target.value })
              }
              className={input}
            />

            <PatternFormat
              format="###.###.###-##"
              placeholder="CPF"
              value={form.cpf}
              onValueChange={(values) =>
                setForm(prev => ({ ...prev, cpf: values.value }))
              }
              className={input}
            />

            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className={input}
            />

          </div>

          {/* Cartão */}

          <div className="space-y-4">

            <h2 className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 uppercase tracking-wide">
              Cartão
            </h2>

            <PatternFormat
              format="#### #### #### ####"
              placeholder="Número do cartão"
              value={form.numeroCartao}
              onValueChange={(values) =>
                setForm(prev => ({ ...prev, numeroCartao: values.value }))
              }
              className={input}
            />

            <input
              placeholder="Nome no cartão"
              value={form.nomeCartao}
              onChange={(e) =>
                setForm({ ...form, nomeCartao: e.target.value })
              }
              className={input}
            />

            <div className="grid grid-cols-2 gap-4">

              <PatternFormat
                format="##/##"
                placeholder="MM/AA"
                value={form.validade}
                onValueChange={(values) =>
                  setForm(prev => ({ ...prev, validade: values.formattedValue }))
                }
                className={input}
              />

              <NumericFormat
                allowLeadingZeros
                decimalScale={0}
                maxLength={3}
                value={form.cvv}
                onValueChange={(values) =>
                  setForm(prev => ({ ...prev, cvv: values.value }))
                }
                placeholder="CVV"
                className={input}
              />

            </div>

          </div>

        </div>

        {/* CARD PREVIEW */}

        <div className="flex items-center justify-center">

          <div className="w-full h-full max-w-md flex flex-col justify-around items-end gap-20">

            <button
              onClick={() => navigate(-1)}
              className="w-32  border border-gray-300 dark:border-zinc-700 py-3 rounded-lg text-gray-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 transition"
            >
              Voltar
            </button>

            <div className="bg-gradient-to-br from-zinc-900 to-black text-white rounded-2xl p-8 shadow-2xl">

              <div className="flex justify-between mb-10">

                <span className="text-sm opacity-80">
                  Cartão
                </span>

                <span className="uppercase text-sm font-semibold">
                  {bandeira || "CARD"}
                </span>

              </div>

              <div className="text-2xl tracking-widest font-mono mb-8">

                {form.numeroCartao
                  ? form.numeroCartao.replace(/(.{4})/g, "$1 ").trim()
                  : "0000 0000 0000 0000"}

              </div>

              <div className="flex justify-between">

                <div>

                  <div className="text-xs opacity-60">
                    Titular
                  </div>

                  <div className="uppercase tracking-wide">
                    {form.nomeCartao || "NOME DO TITULAR"}
                  </div>

                </div>

                <div>

                  <div className="text-xs opacity-60">
                    Validade
                  </div>

                  <div>
                    {form.validade || "MM/AA"}
                  </div>

                </div>

              </div>

            </div>

            <button
              onClick={continuar}
              disabled={!formularioValido()}
              className={`w-48 py-3 rounded-lg font-medium transition
                ${formularioValido()
                  ? "bg-[#C89B3C] hover:bg-[#B88A2F] text-white"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"}
              `}
            >
              Continuar
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}