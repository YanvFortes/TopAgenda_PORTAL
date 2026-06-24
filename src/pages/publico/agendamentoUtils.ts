export function gerarHorarios() {
  const horarios: string[] = [];

  let minutos = 7 * 60; // 07:00
  const fim = 22 * 60; // 22:00

  while (minutos < fim) {
    const h = Math.floor(minutos / 60)
      .toString()
      .padStart(2, "0");

    const m = (minutos % 60)
      .toString()
      .padStart(2, "0");

    horarios.push(`${h}:${m}`);

    minutos += 15;
  }

  return horarios;
}