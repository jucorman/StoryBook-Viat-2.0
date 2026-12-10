import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { FilaDeEvento } from './FilaDeEvento';
import { tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';

const meta = {
  title: 'Moléculas/Fila de evento',
  component: FilaDeEvento,
  tags: ['autodocs'],
  args: { tipo: 'reduccion-secundaria', onClick: fn() },
  decorators: [(Story) => <div style={{ width: 288 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Fila de la lista «Eventos» del menú de acciones (manual VIAT, slide 26) · Figma **Fila de evento** (876:4361).

- **Toda la fila es el objetivo de clic** (48 px de alto). Al activarla, el evento queda listo para arrastrar a una calle (slide 27). El ⠿ es una señal visual, no un botón aparte.
- Ícono de 20 px en círculo de 32 px con el color de su categoría: restricción (rojo), actividad (neutro), mantención.
- Hover: \`color/card/bg-hover\`. Focus: \`color/focus/ring\` 1.5 px.
- En código es un \`<button>\` con \`aria-label\` «Agregar <evento> al mapa».
- **Mantención de línea** (slides 32–34) abre el formulario de líneas 1·2·3 con hora de inicio y término; no se arrastra a una calle.
        `,
      },
    },
  },
} satisfies Meta<typeof FilaDeEvento>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Matriz: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 288px)', gap: '4px 16px' }}>
      {['Default', 'Hover', 'Focus'].map((s) => <span key={s} className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{s}</span>)}
      {(Object.keys(tiposDeEvento) as TipoEvento[]).flatMap((t) => [
        <FilaDeEvento key={t + 'd'} tipo={t} />,
        <FilaDeEvento key={t + 'h'} tipo={t} data-state="hover" />,
        <FilaDeEvento key={t + 'f'} tipo={t} data-state="focus" />,
      ])}
    </div>
  ),
};
