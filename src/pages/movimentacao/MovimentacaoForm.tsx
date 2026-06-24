import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { movimentacaoSchema } from "./movimentacao.schema"
import type { MovimentacaoFormData } from "./movimentacao.schema"
import { TipoMovimentacao } from "../../core/types/enums/enums"

import { registrarMovimentacao } from "../../core/api/services/movimentoEstoque.service"

import { toast } from "react-hot-toast"

interface Props {
    produto: any
}

export default function MovimentacaoForm({ produto }: Props) {

    const queryClient = useQueryClient()

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm<MovimentacaoFormData>({
        resolver: zodResolver(movimentacaoSchema) as any,
        defaultValues: {
            tipo: TipoMovimentacao.Entrada,
            quantidade: 1
        }
    })

    const mutation = useMutation({

        mutationFn: (data: MovimentacaoFormData) =>
            registrarMovimentacao({
                produtoId: produto.id,
                tipo: data.tipo,
                quantidade: data.quantidade,
                observacao: data.observacao ?? ""
            }),

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["produtos"]
            })

            queryClient.invalidateQueries({
                queryKey: ["movimentacoes", produto.id]
            })

            toast.success("Movimentação registrada!")
        },

        // onError removido — interceptor do axios já exibe a mensagem do backend

    })

    return (

        <form
            onSubmit={handleSubmit((d) => mutation.mutate(d))}
            className="space-y-4"
        >

            <select
                {...register("tipo", { valueAsNumber: true })}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700
                        bg-white dark:bg-zinc-800 text-gray-800 dark:text-white"
            >
                <option value={TipoMovimentacao.Entrada}>Entrada</option>
                <option value={TipoMovimentacao.Saida}>Saída</option>
            </select>

            <input
                type="number"
                {...register("quantidade")}
                placeholder="Quantidade"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700
        bg-white dark:bg-zinc-800 text-gray-800 dark:text-white"
            />

            {errors.quantidade && (
                <p className="text-red-500 text-sm">
                    {errors.quantidade.message}
                </p>
            )}

            <textarea
                {...register("observacao")}
                placeholder="Observação"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-zinc-700
        bg-white dark:bg-zinc-800 text-gray-800 dark:text-white"
            />

            <button
                className="w-full bg-[#C89B3C] text-white py-2 rounded-lg"
            >
                Registrar
            </button>

        </form>
    )
}