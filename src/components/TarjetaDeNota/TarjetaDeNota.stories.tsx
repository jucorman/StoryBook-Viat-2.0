import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { TarjetaDeNota } from './TarjetaDeNota';

const texto = 'Pala L2 con falla hidráulica: mantención llega 08:00. No asignar Jumbo 02 a Calle 9.';

const meta = {
  title: 'Moléculas/Tarjeta de nota',
  component: TarjetaDeNota,
  tags: ['autodocs'],
  args: { autor: 'M. Rojas', hora: '06:40', texto, estado: 'reciente', pie: 'Expira en 18 h', onAlternarFijada: fn() },
  decorators: [(Story) => <div style={{ width: 288 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Nota general del turno (solo coordinadores) · Figma **Tarjeta de nota** (1447:60).

- **Reciente**: expira a las 24 h.
- **Fijada**: con candado, no expira (fondo \`color/input/bg-warning\`).
- **Por expirar**: queda menos de 1 h; el pie pasa a \`color/text/danger\`.
- El candado alterna Reciente ↔ Fijada. Sin \`onAlternarFijada\` no se muestra (lectura).
        `,
      },
    },
  },
} satisfies Meta<typeof TarjetaDeNota>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reciente: Story = {};
export const Fijada: Story = { args: { estado: 'fijada' } };
export const PorExpirar: Story = { name: 'Por expirar', args: { estado: 'por-expirar', pie: 'Expira en 30 min' } };

export const AlternarCandado: Story = {
  name: 'Alternar candado',
  parameters: { controls: { disable: true } },
  render: (args) => {
    const [fijada, setFijada] = useState(false);
    return <TarjetaDeNota {...args} estado={fijada ? 'fijada' : 'reciente'} onAlternarFijada={() => setFijada(!fijada)} />;
  },
};
