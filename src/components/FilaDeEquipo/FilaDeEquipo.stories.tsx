import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { FilaDeEquipo } from './FilaDeEquipo';

const meta = {
  title: 'Moléculas/Fila de equipo',
  component: FilaDeEquipo,
  tags: ['autodocs'],
  args: { nombre: 'Dumper 31', tipo: 'dumper', estado: 'operativo', fila: 'lista', onClick: fn() },
  argTypes: { notificacion: { control: 'object' } },
  decorators: [(Story) => <div style={{ width: 288 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Fila de un equipo en el Panel Equipos · Figma **Fila de equipo** (1065:95).

- **El punto da el estado, la forma da el tipo** (Indicador de estado 12 + Ícono de equipo).
- **Fila**: *Arrastrable* (grupo «Sin posicionar», con ⠿, se arrastra al mapa) · *Lista* (grupos con calle).
- **Estados**: Default · Hover · Activo (fondo hover + borde \`color/focus/ring\`).
- Opcionales: detalle (operador), sector, Badge de estado, **Cambiar operador** (solo Lista: reasigna sin mover el equipo) y **Punto de notificación** (número de novedades en las últimas 2 h, o *alerta* roja que pulsa si pasó a fuera de servicio).
- Nombre en Body XS/Medium (14 px) para que el encabezado del grupo mande.
        `,
      },
    },
  },
} satisfies Meta<typeof FilaDeEquipo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Lista: Story = { args: { detalle: 'M. Rojas', sector: 'Norte' } };
export const Arrastrable: Story = { args: { estado: 'sin-posicionar', fila: 'arrastrable' } };
export const ConBadge: Story = { name: 'Con badge', args: { tipo: 'jumbo', nombre: 'Jumbo 09', estado: 'estacionado', mostrarBadge: true } };
export const CambiarOperador: Story = {
  name: 'Cambiar operador',
  args: { tipo: 'lhd', nombre: 'LHD 04', detalle: 'A. Noa', onCambiarOperador: fn() },
};
export const Notificaciones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 4 }}>
      <FilaDeEquipo nombre="Dumper 12" tipo="dumper" estado="operativo" detalle="J. Soto" notificacion={2} />
      <FilaDeEquipo nombre="Jumbo 02" tipo="jumbo" estado="fuera-de-servicio" detalle="Falla hidráulica" notificacion="alerta" />
    </div>
  ),
};

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: '90px repeat(3, 288px)', gap: 12, alignItems: 'center' }}>
      <span />
      {['Default', 'Hover', 'Activo'].map((s) => <span key={s} className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{s}</span>)}
      {(['arrastrable', 'lista'] as const).map((f) => (
        <>
          <span key={f} className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{f}</span>
          <FilaDeEquipo nombre="Dumper 31" tipo="dumper" estado="sin-posicionar" fila={f} />
          <FilaDeEquipo nombre="Dumper 31" tipo="dumper" estado="sin-posicionar" fila={f} data-state="hover" />
          <FilaDeEquipo nombre="Dumper 31" tipo="dumper" estado="sin-posicionar" fila={f} activa />
        </>
      ))}
    </div>
  ),
};
