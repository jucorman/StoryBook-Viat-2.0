import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { GrupoDeMarcadores, MarcadorDeEquipo, MarcadorDeEvento, PuntoDeNotificacion } from './Marcadores';
import type { TipoEquipo } from '../IconoEquipo/IconoEquipo';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';

const meta = {
  title: 'Moléculas/Marcadores del mapa',
  component: MarcadorDeEquipo,
  tags: ['autodocs'],
  args: { tipo: 'dumper', estado: 'operativo', codigo: 'DP004', notificacion: 1, onClick: fn() },
  argTypes: {
    tipo: { control: 'inline-radio', options: ['dumper', 'jumbo', 'lhd'] },
    estado: { control: 'inline-radio', options: ['operativo', 'estacionado', 'fuera-de-servicio', 'sin-posicionar'] },
  },
  parameters: { docs: { description: { component: 'Marcador de equipo y Punto de notificación. Figma: frame `Marcador` (2554:52163) con `Market_equipos` (2554:385606) y `Punto de notificación` (2285:65169). El estado `sin-posicionar` es «No posicionado».' } } },
  decorators: [(Story) => <div style={{ padding: 24, background: 'var(--color-map-background)' }}><Story /></div>],
} satisfies Meta<typeof MarcadorDeEquipo>;
export default meta;
type Story = StoryObj<typeof meta>;

const tipos: TipoEquipo[] = ['dumper', 'jumbo', 'lhd'];
const estados: EstadoEquipo[] = ['fuera-de-servicio', 'estacionado', 'sin-posicionar', 'operativo'];
const prefijo: Record<TipoEquipo, string> = { dumper: 'DP', jumbo: 'JRS', lhd: 'LHD' };

export const Playground: Story = {};

export const Matriz: Story = {
  name: 'Matriz · tipo × estado',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 80px)', gap: 24, justifyItems: 'center' }}>
      {tipos.flatMap((t) => estados.map((e) => (
        <MarcadorDeEquipo key={t + e} tipo={t} estado={e} codigo={`${prefijo[t]}004`} notificacion={e === 'fuera-de-servicio' ? 'alerta' : 1} />
      )))}
    </div>
  ),
};

export const PuntosDeNotificacion: Story = {
  name: 'Punto de notificación',
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <PuntoDeNotificacion valor={1} />
      <PuntoDeNotificacion valor="alerta" pulso={false} />
      <PuntoDeNotificacion valor="alerta" />
    </div>
  ),
};

export const Grupos: Story = {
  name: 'Grupo de marcadores',
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <GrupoDeMarcadores total={5} />
      <GrupoDeMarcadores total={5} contieneFS />
      <GrupoDeMarcadores total={5} contieneFS tamano={28} />
      <GrupoDeMarcadores total={5} tamano={28} />
    </div>
  ),
};

export const Eventos: Story = {
  name: 'Marcador de evento',
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {[false, true].map((sel) => (
        <div key={String(sel)} style={{ display: 'flex', gap: 20, alignItems: 'flex-end' }}>
          {(Object.keys(tiposDeEvento) as TipoEvento[]).map((t) => <MarcadorDeEvento key={t} tipo={t} seleccionado={sel} />)}
        </div>
      ))}
    </div>
  ),
};
