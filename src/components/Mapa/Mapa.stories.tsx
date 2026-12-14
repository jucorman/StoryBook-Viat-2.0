import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Mapa } from './Mapa';
import { GrupoDeMarcadores, MarcadorDeEquipo, MarcadorDeEvento } from './Marcadores';
import { Taller } from '../Taller/Taller';
import { BandaModoHistorico } from '../ModoHistorico/ModoHistorico';

const elementos = [
  { id: 'm1', x: 230, y: 185, contenido: <MarcadorDeEquipo tipo="dumper" estado="operativo" codigo="DP004" notificacion={1} onClick={fn()} /> },
  { id: 'm2', x: 420, y: 60, contenido: <MarcadorDeEquipo tipo="jumbo" estado="estacionado" codigo="JRS012" onClick={fn()} /> },
  { id: 'm3', x: 700, y: 75, contenido: <MarcadorDeEquipo tipo="lhd" estado="fuera-de-servicio" codigo="LHD007" notificacion="alerta" onClick={fn()} /> },
  { id: 'm4', x: 1000, y: 230, contenido: <MarcadorDeEquipo tipo="dumper" estado="sin-posicionar" codigo="DP031" onClick={fn()} /> },
  { id: 'g1', x: 1030, y: 520, contenido: <GrupoDeMarcadores total={5} contieneFS onClick={fn()} /> },
  { id: 'v1', x: 845, y: 410, contenido: <MarcadorDeEvento tipo="bloqueo-por-trabajos" onClick={fn()} /> },
  { id: 'v2', x: 560, y: 115, contenido: <MarcadorDeEvento tipo="toma-de-muestra" onClick={fn()} /> },
];

const meta = {
  title: 'Organismos/Mapa',
  component: Mapa,
  tags: ['autodocs'],
  args: { elementos, alto: 600 },
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div style={{ padding: 16 }}><Story /></div>],
} satisfies Meta<typeof Mapa>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ConZoom: Story = { name: 'Con zoom (×2)', args: { defaultZoom: 2 } };
export const ConTaller: Story = {
  name: 'Con Taller fuera de calle',
  args: {
    children: (
      <div style={{ position: 'absolute', top: 16, left: 16 }}>
        <Taller nombre="Taller de superficie" equipos={[{ id: 't1', tipo: 'dumper', estado: 'fuera-de-servicio', codigo: 'DP141', desde: 'hace 2 h' }, { id: 't2', tipo: 'jumbo', estado: 'estacionado', codigo: 'JRS034', desde: 'hace 1 h' }]} />
      </div>
    ),
  },
};
export const ModoHistorico: Story = {
  name: 'Modo histórico (solo lectura)',
  args: {
    soloLectura: true,
    children: <div style={{ position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)' }}><BandaModoHistorico momento="jue 12 nov · 14:00" onVolver={fn()} /></div>,
  },
};
