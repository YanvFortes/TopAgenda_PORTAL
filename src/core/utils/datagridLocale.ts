export const ptBRDataGrid = {
  noRowsLabel: "Nenhum registro encontrado",

  paginationRowsPerPage: "Linhas por página",

  paginationDisplayedRows: ({ from, to, count }: any) =>
    `${from}-${to} de ${count !== -1 ? count : `mais de ${to}`}`,
}