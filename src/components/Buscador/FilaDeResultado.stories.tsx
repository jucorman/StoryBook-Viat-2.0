import type { Meta, StoryObj } from '@storybook/react';
import { FilaDeResultado, type Equipo } from './FilaDeResultado';
import { StateGrid } from '../../docs/StateGrid';

const ejemplos: Record<string, Equipo> = {
  Operativo: { id: '1', nombre: 'Pala 18', estado: 'operativo', calle: 'Calle 12', sector: 'Norte' },
  Estacionado: { id: '2', nombre: 'Pala 15', estado: 'estacionado', calle: 'Calle 3', sector: 'Sur' },
  'Fuera de servicio': { id: '3', nombre: 'Pala 12', estado: 'fuera-de-servicio', calle: 'Calle 7', sector: 'Norte' },
  'Sin posicionar': { id: '4', nombre: 'Pala 10', estado: 'sin-posicionar' },
};

const meta = {
  title: 'Moléculas/Fila de resultado',
  component: FilaDeResultado,
  tags: ['autodocs'],
  args: { equipo: ejemplos.Operativo, consulta: 'pa 1' },
  parameters: {
    docs: {
      description: {
        component: `
Fila del Buscador · Figma **Fila de resultado** (794:278).

Indicador de estado (color + símbolo, WCAG 1.4.1) + nombre con la coincidencia en negrita + calle y estado + sector.

- **Hover**: mouse · **Activo**: resaltado por teclado (↑↓), con borde de foco.
- **Sin posicionar**: equipo agregado sin calle; borde punteado y «No está en el mapa».
        `,
      },
    },
  },
} satisfies Meta<typeof FilaDeResultado>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  decorators: [(Story) => <div role="listbox" aria-label="Ejemplo" style={{ width: 400 }}><Story /></div>],
};

export const Matriz: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <div role="listbox" aria-label="Matriz"><Story /></div>],
  render: () => (
    <StateGrid
      columns={['Default', 'Hover', 'Activo']}
      rows={Object.keys(ejemplos)}
      render={(row, col) => (
        <div style={{ width: 320 }}>
          <FilaDeResultado
            equipo={ejemplos[row]}
            consulta="pa 1"
            activo={col === 'Activo'}
            data-state={col === 'Hover' ? 'hover' : undefined}
          />
        </div>
      )}
    />
  ),
};
