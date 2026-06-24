import EmpresaForm from "./EmpresaForm"

interface Props {
  empresa: any
  onClose: () => void
}

export default function EmpresaModal({ empresa, onClose }: Props) {

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-6">

        <h2 className="text-xl font-bold mb-5 text-gray-800 dark:text-zinc-200">
          Dados da Empresa
        </h2>

        <EmpresaForm
          empresa={empresa}
          onSuccess={onClose}
        />

        <button
          onClick={onClose}
          className="mt-4 text-sm text-gray-500 dark:text-zinc-400 hover:text-gray-800 dark:hover:text-white transition"
        >
          Cancelar
        </button>

      </div>

    </div>

  )

}