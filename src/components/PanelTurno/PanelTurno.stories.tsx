import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PanelTurno, type NotaTurno } from './PanelTurno';

const notas: NotaTurno[] = [
  { id: 'n1', autor: 'J. Soto', hora: 'ayer 19:30', estado: 'fijada', texto: 'Calle 9 cerrada hasta nuevo aviso por inestabilidad del techo. No ingresar equipos.' },
  { id: 'n2', autor: 'M. Rojas', hora: '06:40', estado: 'reciente', pie: 'Expira en 18 h', texto: 'Pala L2 con falla hidráulica: mantención llega 08:00. No asignar Jumbo 02 a Calle 9.' },
  { id: 'n3', autor: 'P. Díaz', hora: 'ayer 13:10', estado: 'por-expirar', pie: 'Expira en 30 min', texto: 'Revisar presión de neumáticos del Dumper 15 antes de salir.' },
];

const meta = {
  title: 'Organismos/Panel Turno',
  component: PanelTurno,
  tags: ['autodocs'],
  args: {
    turno: 'Turno A · 08:00–20:00 · Coordinador M. Rojas',
    notas,
    permiso: 'coordinador',
    onPublicar: fn(),
    onAlternarFijada: fn(),
    onCerrar: fn(),
  },
  argTypes: {
    permiso: { control: 'inline-radio', options: ['coordinador', 'solo-lectura'] },
    notas: { control: false },
  },
  decorators: [(Story) => <div style={{ height: 900, display: 'flex' }}><Story /></div>],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Panel del ítem «Turno» del menú lateral · Figma **Panel Turno** (1455:271).

- **Coordinador**: *Nueva nota* para el próximo turno (solo la ven coordinadores) y **Notas del turno**, con las **fijadas primero** y luego las recientes.
- El candado de cada nota alterna Reciente ↔ Fijada. Las fijadas no expiran; las recientes expiran a las 24 h y el pie pasa a rojo cuando queda menos de 1 h.
- **Solo lectura**: un mensaje indica que las notas son solo para coordinadores y administradores.
- La actividad del turno se sacó (13 nov): el registro de lo que pasa en el mapa vive en *Historial* y las alertas irán a notificaciones (por definir).

La historia *Interactiva* publica notas y alterna el candado.
        `,
      },
    },
  },
} satisfies Meta<typeof PanelTurno>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Coordinador: Story = {};

export const SoloLectura: Story = { name: 'Solo lectura', args: { permiso: 'solo-lectura' } };

export const SinNotas: Story = { name: 'Sin notas', args: { notas: [] } };

export const Interactiva: Story = {
  render: (args) => {
    const [lista, setLista] = useState(notas);
    return (
      <PanelTurno
        {...args}
        notas={lista}
        onPublicar={(n) => {
          args.onPublicar?.(n);
          setLista((l) => [
            { id: `n${Date.now()}`, autor: 'Tú', hora: 'ahora', texto: n.texto, estado: n.fijada ? 'fijada' : 'reciente', pie: 'Expira en 24 h' },
            ...l,
          ]);
        }}
        onAlternarFijada={(nota) => {
          args.onAlternarFijada?.(nota);
          setLista((l) =>
            l.map((x) => (x.id === nota.id ? { ...x, estado: x.estado === 'fijada' ? 'reciente' : 'fijada', pie: x.pie ?? 'Expira en 24 h' } : x)),
          );
        }}
      />
    );
  },
};
