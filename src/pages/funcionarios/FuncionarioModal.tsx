import FuncionarioForm from "./FuncionarioForm";

interface Props {
  funcionario: any | null;
  onClose: () => void;
}

export default function FuncionarioModal({ funcionario, onClose }: Props) {

  return (

    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 forced-0">

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl shadow-2xl w-full max-w-md p-6">

        <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-zinc-200">
          {funcionario ? "Editar" : "Novo"} Funcionário
        </h2>

        <FuncionarioForm
          funcionario={funcionario ?? undefined}
          onSuccess={onClose}
        />

        <button
          onClick={onClose}
          className="mt-6 text-gray-500 hover:text-gray-800 dark:text-zinc-400 dark:hover:text-white transition"
        >
          Cancelar
        </button>

      </div>
    </div>
  );
}