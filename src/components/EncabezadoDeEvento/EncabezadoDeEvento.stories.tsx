import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { EncabezadoDeEvento, tiposDeEvento, type TipoEvento } from './EncabezadoDeEvento';

const meta = {
  title: 'Moléculas/Encabezado de evento',
  component: EncabezadoDeEvento,
  tags: ['autodocs'],
  args: { tipo: 'bloqueo-por-trabajos', subtitulo: 'Calle 7 · N41', onClose: fn() },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Encabezado de popovers y modales de eventos · Figma **Encabezado de evento** (1396:238).

Ícono en círculo con el color de su **categoría** (tokens \`color/event/*\`), tipo de evento como título y ubicación como subtítulo.

| Categoría | Tipos |
|---|---|
| Restricción (rojo) | Reducción secundaria, Bloqueo por trabajos |
| Actividad (neutro) | Inspección de seguridad, Toma de muestra, Caminata, Acopio |
| Mantención (azul) | Mantención de línea |

Sin \`onClose\` no se muestra la ✕.
        `,
      },
    },
  },
} satisfies Meta<typeof EncabezadoDeEvento>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tipos: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: '24px 32px' }}>
      {(Object.keys(tiposDeEvento) as TipoEvento[]).map((t) => (
        <EncabezadoDeEvento key={t} tipo={t} subtitulo="Calle 7 · N41" onClose={() => {}} />
      ))}
    </div>
  ),
};
