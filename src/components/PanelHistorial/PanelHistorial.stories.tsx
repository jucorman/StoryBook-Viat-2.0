import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PanelHistorial, type RegistroHistorial } from './PanelHistorial';

const registros: RegistroHistorial[] = [
  { id: 'r1', hora: '14:20', evento: 'mantencion-de-linea', texto: 'Mantención de línea en L2', detalle: 'Línea 2 · 14:00–16:00 · por M. Rojas' },
  { id: 'r2', hora: '14:05', estado: 'operativo', equipo: 'Jumbo 09', texto: 'Jumbo 09 posicionado en Calle 14', detalle: 'Operativo · por J. Soto' },
  { id: 'r3', hora: '13:42', estado: 'estacionado', equipo: 'Jumbo 09', texto: 'Jumbo 09 quedó Estacionado', detalle: 'Calle 14 · por J. Soto' },
  { id: 'r4', hora: '13:05', estado: 'fuera-de-servicio', equipo: 'Dumper DP04', texto: 'Dumper DP04 quedó Fuera de servicio', detalle: 'Calle 9 · por M. Rojas' },
  { id: 'r5', hora: '12:10', evento: 'bloqueo-por-trabajos', texto: 'Bloqueo creado en Calle 7', detalle: 'Tramo Z4–Z12 · por M. Rojas' },
  { id: 'r6', hora: '12:02', estado: 'operativo', equipo: 'Dumper DP12', texto: 'Dumper DP12 movido a Calle 14', detalle: 'Desde Calle 9 · por J. Soto' },
  { id: 'r7', hora: '11:48', estado: 'operativo', equipo: 'Dumper DP15', texto: 'Dumper DP15 volvió a Operativo', detalle: 'Calle 3 · por J. Soto' },
  { id: 'r8', hora: '09:15', estado: 'operativo', equipo: 'Dumper DP12', texto: 'Asignado a A. Noa', detalle: 'Calle 9 · por M. Rojas' },
  { id: 'r9', hora: '08:10', estado: 'estacionado', equipo: 'Dumper DP12', texto: 'Quedó Estacionado', detalle: 'Calle 9 · por P. Díaz' },
];

const meta = {
  title: 'Organismos/Panel Historial',
  component: PanelHistorial,
  tags: ['autodocs'],
  args: {
    registros,
    onSeleccionar: fn(),
    onVerOtraHora: fn(),
    onPeriodo: fn(),
    onQuitarEquipo: fn(),
    onCerrar: fn(),
  },
  argTypes: {
    registros: { control: false },
    defaultFiltro: { control: 'inline-radio', options: ['todo', 'equipos', 'eventos'] },
  },
  decorators: [(Story) => <div style={{ height: 940, display: 'flex' }}><Story /></div>],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Panel del ítem «Historial» del menú lateral · Figma **Panel Historial** (1532:455).

- Registro de **estados, movimientos y eventos** del mapa (sin notas ni comentarios por ahora), **agrupado por hora**, el más reciente arriba. Cada línea es una *Fila de actividad*.
- **Período** (Select): Este turno · Últimas 24 h · Secuencia 7×7 (desde el miércoles 07:00).
- **Filtro = Todo**: pestañas Todo / Equipos / Eventos.
- **Filtro = Equipo**: se abre desde «Ver historial» del *Popover · Equipo*; el chip «Filtrado por …» quita el filtro.
- **Clic en una fila** centra el mapa en el equipo o evento.
- **Ver el mapa a otra hora** abre la Línea de tiempo (Modo histórico).
        `,
      },
    },
  },
} satisfies Meta<typeof PanelHistorial>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Todo: Story = { name: 'Filtro · Todo' };

export const FiltroEquipo: Story = {
  name: 'Filtro · Equipo',
  args: { equipo: 'Dumper DP12' },
};

export const SoloEventos: Story = { name: 'Pestaña Eventos', args: { defaultFiltro: 'eventos' } };

export const SinRegistros: Story = { name: 'Sin registros', args: { registros: [] } };

export const Interactivo: Story = {
  render: (args) => {
    const [equipo, setEquipo] = useState<string | null>(null);
    return (
      <PanelHistorial
        {...args}
        equipo={equipo}
        onQuitarEquipo={() => {
          args.onQuitarEquipo?.();
          setEquipo(null);
        }}
        onSeleccionar={(r) => {
          args.onSeleccionar?.(r);
          if (r.equipo) setEquipo(r.equipo);
        }}
      />
    );
  },
  parameters: {
    docs: { description: { story: 'Clic en una fila de equipo: filtra por ese equipo (simula «Ver historial»). El chip ✕ quita el filtro.' } },
  },
};
