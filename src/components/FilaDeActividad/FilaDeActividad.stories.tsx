import type { Meta, StoryObj } from '@storybook/react';
import { FilaDeActividad } from './FilaDeActividad';

const meta = {
  title: 'Moléculas/Fila de actividad',
  component: FilaDeActividad,
  tags: ['autodocs'],
  args: { estado: 'estacionado', texto: 'Jumbo 09 quedó Estacionado', detalle: 'Calle 14 · por J. Soto', hora: '13:42' },
  decorators: [(Story) => <ul style={{ width: 288, margin: 0, padding: 0 }}><Story /></ul>],
  parameters: {
    docs: {
      description: {
        component: `
Una línea de «Actividad del turno» · Figma **Fila de actividad** (1447:28).

- **Cambio de estado**: usa el Indicador de estado (prop \`estado\`).
- **Evento**: usa el ícono del tipo con el color de su categoría (prop \`evento\`).
- Hora a la derecha en Mono. Se renderiza como \`<li>\`: ponla dentro de una lista.
        `,
      },
    },
  },
} satisfies Meta<typeof FilaDeActividad>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CambioDeEstado: Story = { name: 'Cambio de estado' };
export const Evento: Story = {
  args: { estado: undefined, evento: 'bloqueo-por-trabajos', texto: 'Bloqueo en Calle 7 · Z4–Z12', detalle: 'por M. Rojas', hora: '12:05' },
};

export const ActividadDelTurno: Story = {
  name: 'Actividad del turno',
  parameters: { controls: { disable: true } },
  render: () => (
    <>
      <FilaDeActividad estado="estacionado" texto="Jumbo 09 quedó Estacionado" detalle="Calle 14 · por J. Soto" hora="13:42" />
      <FilaDeActividad evento="acopio" texto="Acopio en Calle 12 · 3 → 2" detalle="por Tú" hora="13:10" />
      <FilaDeActividad estado="fuera-de-servicio" texto="Dumper 04 quedó Fuera de servicio" detalle="Falla hidráulica · por A. Noa" hora="12:48" />
      <FilaDeActividad evento="bloqueo-por-trabajos" texto="Bloqueo en Calle 7 · Z4–Z12" detalle="por M. Rojas" hora="12:05" />
      <FilaDeActividad estado="operativo" texto="LHD 04 quedó Operativo" detalle="Calle 33 · con A. Noa" hora="11:30" />
    </>
  ),
};
