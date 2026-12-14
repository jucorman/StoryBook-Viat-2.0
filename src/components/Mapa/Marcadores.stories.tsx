import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { GrupoDeMarcadores, MarcadorDeEquipo, MarcadorDeEvento } from './Marcadores';
import type { TipoEquipo } from '../IconoEquipo/IconoEquipo';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';

const meta = {
  title: 'Moléculas/Marcadores del mapa',
  component: MarcadorDeEquipo,
  tags: ['autodocs'],
  args: { tipo: 'dumper', estado: 'operativo', numero: '004', vista: 'chip', tamano: 'normal', onClick: fn() },
  argTypes: {
    tipo: { control: 'inline-radio', options: ['dumper', 'jumbo', 'lhd'] },
    estado: { control: 'inline-radio', options: ['sin-posicionar', 'operativo', 'estacionado', 'fuera-de-servicio'] },
    vista: { control: 'inline-radio', options: ['chip', 'circulo'] },
    tamano: { control: 'inline-radio', options: ['normal', 'grande', 'muy-grande', 'extra-grande'] },
  },
  parameters: { docs: { description: { component: 'Marcador de equipo (1178:264), Grupo de marcadores (1182:57194) y Marcador de evento (2149:315253). El estado `sin-posicionar` se muestra como Pendiente (recién soltado).' } } },
  decorators: [(Story) => <div style={{ padding: 24, background: 'var(--color-map-background)' }}><Story /></div>],
} satisfies Meta<typeof MarcadorDeEquipo>;
export default meta;
type Story = StoryObj<typeof meta>;

const tipos: TipoEquipo[] = ['dumper', 'jumbo', 'lhd'];
const estados: EstadoEquipo[] = ['sin-posicionar', 'operativo', 'estacionado', 'fuera-de-servicio'];

export const Playground: Story = {};

export const Matriz: Story = {
  name: 'Matriz · tipo × estado',
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, max-content)', gap: 20 }}>
      {tipos.flatMap((t) => estados.map((e) => <MarcadorDeEquipo key={t + e} {...args} tipo={t} estado={e} />))}
    </div>
  ),
};

export const Tamanos: Story = {
  name: 'Tamaños',
  render: (args) => (
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
      {(['normal', 'grande', 'muy-grande', 'extra-grande'] as const).map((t) => <MarcadorDeEquipo key={t} {...args} tamano={t} />)}
    </div>
  ),
};

export const Variantes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <MarcadorDeEquipo {...args} seleccionado />
      <MarcadorDeEquipo {...args} cambioReciente />
      <MarcadorDeEquipo {...args} vista="circulo" />
      <MarcadorDeEquipo {...args} vista="circulo" estado="fuera-de-servicio" />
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
