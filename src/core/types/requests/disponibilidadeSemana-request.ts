import type { DisponibilidadeDiaRequestDTO } from "./disponibilidadeDia-request"

export interface DisponibilidadeSemanaRequestDTO {
  funcionarioId: number
  dias: DisponibilidadeDiaRequestDTO[]
}