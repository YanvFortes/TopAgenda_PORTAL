import { api } from "../axios"

async function baixarPdf(url: string, params: object, nomeArquivo: string) {

  const response = await api.get(url, {
    params,
    responseType: "blob"
  })

  const objectUrl = window.URL.createObjectURL(new Blob([response.data]))

  const link = document.createElement("a")
  link.href = objectUrl
  link.setAttribute("download", nomeArquivo)
  document.body.appendChild(link)
  link.click()
  link.remove()

}

const hoje = () => new Date().toISOString().slice(0, 10)

export async function baixarRelatorioFaturamento(inicio: string, fim: string) {
  await baixarPdf(
    "/Relatorio/Faturamento",
    { inicio, fim },
    `relatorio-faturamento-${hoje()}.pdf`
  )
}

export async function baixarRelatorioComissoes(inicio: string, fim: string) {
  await baixarPdf(
    "/Relatorio/Comissoes",
    { inicio, fim },
    `relatorio-comissoes-${hoje()}.pdf`
  )
}

export async function baixarRelatorioAgendamentos(inicio: string, fim: string) {
  await baixarPdf(
    "/Relatorio/Agendamentos",
    { inicio, fim },
    `relatorio-agendamentos-${hoje()}.pdf`
  )
}