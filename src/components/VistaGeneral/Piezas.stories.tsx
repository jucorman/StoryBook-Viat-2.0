import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { FilaColapsable, FilaDeBarra, FilaDeCambio, MatrizSectorEstado, TarjetaDeEstado } from './piezas';
import * as d from './datos';

const meta = {
  title: 'Moléculas/Vista general',
  parameters: { docs: { description: { component: 'Moléculas del Panel Vista general (Figma 807:10).' } } },
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const TarjetasDeEstado: Story = {
  name: 'Tarjeta de estado',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 140px)', gap: 8 }}>
      <TarjetaDeEstado estado="operativo" valor={33} onClick={fn()} />
      <TarjetaDeEstado estado="estacionado" valor={8} onClick={fn()} />
      <TarjetaDeEstado estado="fuera-de-servicio" valor={4} onClick={fn()} />
      <TarjetaDeEstado estado="sin-posicionar" valor={3} onClick={fn()} />
      <TarjetaDeEstado estado="operativo" valor={33} activa />
      <TarjetaDeEstado estado="estacionado" valor={0} />
      <TarjetaDeEstado estado="fuera-de-servicio" valor={0} />
      <TarjetaDeEstado estado="sin-posicionar" valor={0} />
    </div>
  ),
};

export const FilasDeCambio: Story = {
  name: 'Fila de cambio',
  render: () => <ul style={{ width: 288, listStyle: 'none', padding: 0, margin: 0 }}>{d.cambios.slice(0, 3).map((c) => <FilaDeCambio key={c.id} cambio={c} onClick={fn()} />)}</ul>,
};

export const Colapsable: Story = {
  name: 'Fila colapsable',
  render: () => (
    <div style={{ width: 288 }}>
      <FilaColapsable titulo="Eventos activos" resumen="2 bloqueos · L3 en mantención"><p style={{ margin: 0, fontSize: 12 }}>Contenido de la sección</p></FilaColapsable>
      <FilaColapsable titulo="Eventos activos" resumen="2 bloqueos · L3 en mantención" defaultAbierta><p style={{ margin: 0, fontSize: 12 }}>Contenido de la sección</p></FilaColapsable>
    </div>
  ),
};

export const Barras: Story = {
  name: 'Fila de barra',
  render: () => <div style={{ width: 288, display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 28 }}>{d.sectores.map((s) => <FilaDeBarra key={s.sector} datos={s} onClick={fn()} />)}</div>,
};

export const Matriz: Story = {
  name: 'Matriz sector × estado',
  render: () => <MatrizSectorEstado sectores={d.sectores} onCelda={fn()} />,
};
