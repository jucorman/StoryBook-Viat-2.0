import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Taller, type EquipoEnTaller } from './Taller';
import { ZonaDeServicio } from './ZonaDeServicio';

const equipos: EquipoEnTaller[] = [
  { id: 'e1', tipo: 'dumper', estado: 'fuera-de-servicio', codigo: 'DP044', desde: 'hace 3 h', novedades: 1 },
  { id: 'e2', tipo: 'dumper', estado: 'fuera-de-servicio', codigo: 'DP025', desde: 'hace 5 h' },
  { id: 'e3', tipo: 'dumper', estado: 'fuera-de-servicio', codigo: 'DP024', desde: 'hace 40 min', novedades: 1 },
  { id: 'e4', tipo: 'dumper', estado: 'fuera-de-servicio', codigo: 'DP053', desde: 'hace 1 h' },
  { id: 'e5', tipo: 'dumper', estado: 'fuera-de-servicio', codigo: 'DP102', desde: 'hace 7 h' },
  { id: 'e6', tipo: 'dumper', estado: 'fuera-de-servicio', codigo: 'DP012', desde: 'hace 2 h' },
  { id: 'e7', tipo: 'dumper', estado: 'estacionado', codigo: 'DP027', desde: 'hace 25 min' },
  { id: 'e8', tipo: 'dumper', estado: 'estacionado', codigo: 'DP021', desde: 'hace 1 h' },
  { id: 'e9', tipo: 'dumper', estado: 'estacionado', codigo: 'DP018', desde: 'hace 4 h' },
  { id: 'e10', tipo: 'jumbo', estado: 'operativo', codigo: 'JRS004', desde: 'hace 10 min' },
  { id: 'e11', tipo: 'lhd', estado: 'operativo', codigo: 'LHD007', desde: 'hace 15 min' },
];

const meta = {
  title: 'Moléculas/Taller',
  component: Taller,
  tags: ['autodocs'],
  args: { nombre: 'Taller de superficie', equipos, onSoltar: fn(), onSeleccionarEquipo: fn() },
  parameters: { docs: { description: { component: 'Taller y zonas de servicio fuera de calle, dibujados a escala del mapa. Arrastra un equipo encima para ver «Soltar aquí». Figma: página «Lugar del mapa · Taller» (2323:10), componente `Taller` (2756:539471).' } } },
  decorators: [(Story) => <div style={{ padding: 24, minHeight: 620, background: 'var(--color-map-background)' }}><Story /></div>],
} satisfies Meta<typeof Taller>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Cerrado: Story = {};
export const CuandoEntraElMarker: Story = { name: 'Cuando entra el marker', args: { soltando: true } };
export const Abierto: Story = { args: { defaultAbierto: true } };

const zonas = ['Chancado', 'Trasvasije', 'Hundimiento', 'Ventilación', 'M3', 'Taller patio 40'];

export const ZonasDeServicio: Story = {
  name: 'Zonas de servicio',
  render: () => {
    const [abierta, setAbierta] = useState<string | null>(null);
    const contenido: Record<string, EquipoEnTaller[]> = { Chancado: [equipos[9]], Hundimiento: [equipos[0], equipos[6]] };
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 170px)', gap: 8 }}>
        {zonas.map((z) => (
          <ZonaDeServicio key={z} nombre={z} equipos={contenido[z] ?? []} abierta={abierta === z} onClick={() => setAbierta((a) => (a === z ? null : z))} onSoltar={fn()} />
        ))}
        <ZonaDeServicio nombre="Hundimiento" equipos={[]} soltando />
      </div>
    );
  },
};
