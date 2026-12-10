import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PopoverElegirEstado } from './PopoverElegirEstado';
import { OpcionDeEstado } from './OpcionDeEstado';

const meta = {
  title: 'Organismos/Popover · Elegir estado',
  component: PopoverElegirEstado,
  tags: ['autodocs'],
  args: { equipo: 'Jumbo 09', ruta: 'Soltado en Calle 14', onElegir: fn(), onCancel: fn() },
  decorators: [(Story) => <div style={{ paddingLeft: 12 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Aparece al **soltar un equipo en una calle** (manual, slides 22 y 24) · Figma **Popover · Elegir estado** (1607:128).

- **Al soltar**: tres estados — Asignar (operativo), Fuera de servicio y Estacionar.
- **Reposicionar**: muestra la ruta (calle actual → nueva) y ofrece primero **«Mantener <estado actual>»** para no volver a llenar el operador.
- **Cancelar** devuelve el equipo a su lugar (también con **Esc**).
- Filas completas clicables (*Opción de estado*). **↑↓** recorren, **Enter** elige. Patrón ARIA *menu*.
        `,
      },
    },
  },
} satisfies Meta<typeof PopoverElegirEstado>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AlSoltar: Story = { name: 'Al soltar', args: { autoFocus: false } };

export const Reposicionar: Story = {
  args: {
    ruta: 'Calle 33 → Calle 14',
    reposicionar: { estado: 'operativo', detalle: 'Sigue con A. Noa · no hay que llenar datos' },
    cancelarLabel: 'Cancelar · vuelve a Calle 33',
  },
};

export const OpcionEstados: Story = {
  name: 'Opción de estado · estados',
  parameters: { controls: { disable: true } },
  render: () => (
    <div role="menu" aria-label="Ejemplo" style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
      {([['Default', undefined], ['Hover', 'hover'], ['Focus', 'focus']] as const).map(([n, s]) => (
        <div key={n} style={{ width: 288, display: 'grid', gap: 8 }}>
          <span className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{n}</span>
          <OpcionDeEstado estado="operativo" accion="Asignar" ayuda="Queda operativo con un operador" data-state={s} />
        </div>
      ))}
    </div>
  ),
};
