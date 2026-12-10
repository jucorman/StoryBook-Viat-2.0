import type { Meta, StoryObj } from '@storybook/react';
import { IconoEquipo, nombresDeEquipo, type TipoEquipo } from './IconoEquipo';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';

const meta = {
  title: 'Átomos/Ícono de equipo',
  component: IconoEquipo,
  tags: ['autodocs'],
  args: { tipo: 'dumper', estado: 'operativo' },
  parameters: {
    docs: {
      description: {
        component: `
Ilustración 3D de cada tipo de equipo · Figma \`dumper-3d_xs\`, \`jumbo-3d_xs\`, \`lhd-3d_xs\` (página *Marker*).

El color de la carrocería indica el estado; el punto de la fila (Indicador de estado) lo refuerza para quien no distingue colores.
Los SVG se exportaron tal cual de Figma (\`src/assets/equipos\`). \`height\` escala la ilustración manteniendo la proporción.
        `,
      },
    },
  },
} satisfies Meta<typeof IconoEquipo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const estados: EstadoEquipo[] = ['sin-posicionar', 'operativo', 'estacionado', 'fuera-de-servicio'];

export const Matriz: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '80px repeat(4, 120px)', gap: 16, alignItems: 'center' }}>
      <span />
      {estados.map((e) => <span key={e} className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{e}</span>)}
      {(Object.keys(nombresDeEquipo) as TipoEquipo[]).map((t) => (
        <>
          <span key={t} className="t-body-xs-medium">{nombresDeEquipo[t]}</span>
          {estados.map((e) => <IconoEquipo key={t + e} tipo={t} estado={e} height={32} />)}
        </>
      ))}
    </div>
  ),
};
