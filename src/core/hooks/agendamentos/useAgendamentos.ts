import { useQuery } from "@tanstack/react-query";
import { api } from "../../api/axios";

export function useAgendamentos(dataInicio: string, dataFim: string) {
  return useQuery({
    queryKey: ["agendamentos", dataInicio, dataFim],
    queryFn: async () => {
      const { data } = await api.get("/agendamentos", {
        params: { dataInicio, dataFim },
      });
      return data;
    },
  });
}