export interface FuncionarioServicoDTO {
  funcionarioId: number;
  servicoId: number;
  percentualComissao: number;
  valorFixoComissao: number | null;
  precoPersonalizado: number | null;
}