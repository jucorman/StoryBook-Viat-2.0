import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { TarjetaDeEvento } from './TarjetaDeEvento';
import { tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';

const meta = {
  title: 'Moléculas/Tarjeta de evento',
  component: TarjetaDeEvento,
  tags: ['autodocs'],
  args: { tipo: 'reduccion-secundaria', ubicacion: 'Calle 7', detalle: 'Motivo del evento\nDesde 06:10', dato: 'N41', onClick: fn() },
  decorators: [(Story) => <div style={{ width: 288 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Evento en curso (no arrastrable) · Figma **Tarjeta de evento** (1235:465).

- **Barra de color = impacto**: restricción (\`color/event/restriction\`), actividad (\`color/event/activity\`), mantención (\`color/event/maintenance-accent\`).
- El **chevron** indica que la tarjeta abre el evento para editarlo o ubicarlo en el mapa. Toda la tarjeta es un \`<button>\`.
- Hover y Focus para navegación con teclado.
        `,
      },
    },
  },
} satisfies Meta<typeof TarjetaDeEvento>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Matriz: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 288px)', gap: '8px 16px' }}>
      {['Default', 'Hover', 'Focus'].map((s) => <span key={s} className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{s}</span>)}
      {(Object.keys(tiposDeEvento) as TipoEvento[]).flatMap((t) =>
        ([undefined, 'hover', 'focus'] as const).map((s) => (
          <TarjetaDeEvento key={t + s} tipo={t} ubicacion="Calle 7" detalle={'Motivo del evento\nDesde 06:10'} dato="N41" data-state={s} />
        )),
      )}
    </div>
  ),
};
