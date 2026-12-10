import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ControlDeCapas, type GrupoDeCapas } from './ControlDeCapas';

const grupos: GrupoDeCapas[] = [
  {
    titulo: 'Operación',
    capas: [
      { id: 'equipos', label: 'Equipos', activa: true },
      { id: 'eventos', label: 'Eventos', activa: true },
    ],
  },
  {
    titulo: 'Mina',
    capas: [
      { id: 'calles', label: 'Nombres de calles', activa: true },
      { id: 'macrobloques', label: 'Macrobloques', activa: true },
      { id: 'lineas', label: 'Líneas 1, 2 y 3', activa: true },
      { id: 'pex', label: 'Puntos de extracción', activa: false },
      { id: 'acarreo', label: 'Zonas de acarreo', activa: false },
    ],
  },
];

const meta = {
  title: 'Organismos/Control de capas',
  component: ControlDeCapas,
  tags: ['autodocs'],
  args: { grupos, onChange: fn(), onZoomIn: fn(), onZoomOut: fn() },
  decorators: [(Story) => <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', minHeight: 560, width: 320 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Control flotante del mapa · Figma **Control de capas** (2158:14148), en la página *Popover capas*.

- **Cerrado**: botón «Capas» y botones de zoom (+ / −).
- **Abierto**: panel «Capas del mapa» con las capas agrupadas (Operación, Mina) y un interruptor por capa. «Restablecer capas» vuelve a los valores por defecto (\`activa\` de cada capa).
- El botón «Capas» abierto lleva borde de 2px \`color/border/active\` y \`aria-expanded\`.
- **Esc** o la ✕ cierran el panel y devuelven el foco al botón.
        `,
      },
    },
  },
} satisfies Meta<typeof ControlDeCapas>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Cerrado: Story = {};
export const Abierto: Story = { args: { defaultOpen: true } };
