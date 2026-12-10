import type { Meta, StoryObj } from '@storybook/react';
import { Aviso } from './Aviso';

const meta = {
  title: 'Moléculas/Aviso',
  component: Aviso,
  tags: ['autodocs'],
  args: { tipo: 'error', children: 'No se pudo guardar. Revisa tu conexión e inténtalo de nuevo.' },
  argTypes: { children: { control: 'text' } },
  decorators: [(Story) => <div style={{ width: 352 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Mensaje en línea dentro de un panel o modal · Figma **Aviso** (1001:2088).

- **Error**: no se pudo completar la acción. Fondo \`color/input/bg-danger\`, borde \`color/border/error\` e ícono *report*. Se anuncia con \`role="alert"\`.
- **Advertencia**: posible conflicto que no bloquea. Fondo \`color/input/bg-warning\`, borde \`color/border/warning\` e ícono *warning*. Usa \`role="status"\`.

No reemplaza el error de un campo: para eso usa \`error\` en Text Input, Textarea, Select o Date Time Picker.
        `,
      },
    },
  },
} satisfies Meta<typeof Aviso>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Error: Story = {};
export const Advertencia: Story = {
  args: { tipo: 'advertencia', children: 'Pala 18 ya tiene una mantención programada en ese horario.' },
};
