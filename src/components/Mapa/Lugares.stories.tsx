import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { LugarTaller, LugarZona, type EquipoEnLugar } from './Lugares';

const equipos: EquipoEnLugar[] = [
  { id: 'e1', tipo: 'dumper', estado: 'fuera-de-servicio', numero: '141' },
  { id: 'e2', tipo: 'dumper', estado: 'fuera-de-servicio', numero: '379' },
  { id: 'e3', tipo: 'dumper', estado: 'estacionado', numero: '420' },
  { id: 'e4', tipo: 'jumbo', estado: 'fuera-de-servicio', numero: '034' },
  { id: 'e5', tipo: 'dumper', estado: 'operativo', numero: '106' },
];

const meta = {
  title: 'Moléculas/Lugar del mapa',
  component: LugarTaller,
  tags: ['autodocs'],
  args: { nombre: 'Taller de superficie', equipos, onSoltar: fn(), onSeleccionarEquipo: fn() },
  parameters: { docs: { description: { component: 'Lugares fuera de calle, dibujados a escala del mapa como un macrobloque. Arrastra un equipo encima para ver «Soltar aquí». Figma: `Lugar del mapa · Taller` (2323:10).' } } },
  decorators: [(Story) => <div style={{ padding: 24, background: 'var(--color-map-background)' }}><Story /></div>],
} satisfies Meta<typeof LugarTaller>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cerrado: Story = {};
export const Abierto: Story = { args: { defaultAbierto: true } };
export const Soltar: Story = { args: { soltando: true } };
export const SinEquipos: Story = { name: 'Sin equipos', args: { nombre: 'Taller', equipos: [] } };

const zonas = ['Chancado', 'Trasvasije', 'Hundimiento', 'Ventilación', 'M3', 'Taller patio 40'];

export const ZonasDeServicio: Story = {
  name: 'Zonas de servicio',
  render: () => {
    const [abierta, setAbierta] = useState<string | null>(null);
    const contenido: Record<string, EquipoEnLugar[]> = { Chancado: [equipos[4]], Hundimiento: [equipos[0], equipos[2]] };
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 170px)', gap: 8 }}>
        {zonas.map((z) => (
          <LugarZona key={z} nombre={z} equipos={contenido[z] ?? []} abierta={abierta === z} onClick={() => setAbierta((a) => (a === z ? null : z))} onSoltar={fn()} />
        ))}
        <LugarZona nombre="Hundimiento" equipos={[]} soltando />
      </div>
    );
  },
};
