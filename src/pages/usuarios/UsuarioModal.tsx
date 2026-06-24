import UsuarioForm from "./UsuarioForm"
import type { UsuarioDTO } from "../../core/types/entities/usuario"

interface Props {
  onClose: () => void
  usuario?: UsuarioDTO
}

export default function UsuarioModal({ usuario, onClose }: Props) {

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 forced-0">
      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-2xl w-full max-w-xl p-6">

        <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-zinc-200">
          {usuario ? "Editar" : "Novo"} Usuário
        </h2>

        <UsuarioForm
          usuario={usuario ?? undefined}
          onSuccess={onClose}
        />

        <button
          onClick={onClose}
          className="mt-6 text-gray-500 hover:text-gray-800 dark:hover:text-white transition"
        >
          Cancelar
        </button>

      </div>

    </div>

  )

}