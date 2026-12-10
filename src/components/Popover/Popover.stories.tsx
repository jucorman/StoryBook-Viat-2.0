import type { Meta, StoryObj } from '@storybook/react';
import { Popover } from './Popover';

const meta = {
  title: 'Moléculas/Popover',
  component: Popover,
  tags: ['autodocs'],
  args: {
    variante: 'info',
    punta: 'top',
    titulo: 'Nivel de acarreo',
    children: 'Indica la carga de trabajo del turno actual. Verde = bajo, ámbar = medio, rojo = alto.',
  },
  argTypes: { children: { control: 'text' }, titulo: { control: 'text' } },
  parameters: {
    docs: {
      description: {
        component: `
Superficie flotante · Figma **Popover** (226:4).

- **info**: globo explicativo compacto (220px, fondo \`color/background/raised\`), con título y texto. Es la base de los popovers informativos.
- **panel**: contenedor de los popovers de acción (Tramo, Acopio, Elegir estado). Fondo de superficie, radio 12 y padding 16.
- **Punta** opcional hacia el elemento de origen, en cualquiera de los cuatro lados; \`puntaOffset\` la mueve a lo largo del lado.
- Sombra \`Elevation/Popover\`.

El componente es solo la superficie: el anclaje al mapa o a un botón lo resuelve quien lo usa.
        `,
      },
    },
  },
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Puntas: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', padding: 16 }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((p) => (
        <Popover key={p} punta={p} titulo={`Punta ${p}`}>
          Señala al elemento que abrió el popover.
        </Popover>
      ))}
    </div>
  ),
};

export const Panel: Story = {
  args: { variante: 'panel', punta: undefined, titulo: undefined, children: undefined },
  render: (args) => (
    <Popover {...args}>
      <p className="t-body-sm-medium" style={{ margin: 0 }}>Contenido del panel</p>
      <p className="t-body-xs-regular" style={{ margin: 0, color: 'var(--color-text-secundary)' }}>
        Se usa como base de Popover · Tramo, Acopio y Elegir estado.
      </p>
    </Popover>
  ),
};
