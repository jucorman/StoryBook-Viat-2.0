import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PanelEventos, type EventoEnCurso } from './PanelEventos';

const enCurso: EventoEnCurso[] = [
  { id: 'e1', tipo: 'caminata', ubicacion: 'Calle 7', detalle: 'Trabajos de fortificación · desde 06:10', dato: 'N41' },
  { id: 'e2', tipo: 'bloqueo-por-trabajos', ubicacion: 'Calle 12', detalle: 'Limpieza de calle · desde 05:40', dato: 'Norte' },
  { id: 'e3', tipo: 'mantencion-de-linea', ubicacion: 'L3', detalle: 'Línea completa', dato: 'hasta 07:00' },
];

const meta = {
  title: 'Organismos/Panel Eventos',
  component: PanelEventos,
  tags: ['autodocs'],
  args: {
    enCurso,
    onElegirEvento: fn(),
    onArrastrarEvento: fn(),
    onMantencion: fn(),
    onAbrirEvento: fn(),
    onCerrar: fn(),
    onSoloTramo: fn(),
  },
  argTypes: { enCurso: { control: false } },
  decorators: [(Story) => <div style={{ height: 900, display: 'flex' }}><Story /></div>],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Panel del ítem «Eventos» del menú lateral · Figma **Panel Eventos** (891:4900), versión 2.

- **Nuevo evento**, agrupado por impacto con los colores \`color/event/*\`:
  - **Restricciones de tránsito**: Bloqueo por trabajos y Reducción secundaria.
  - **Actividades en terreno**: Inspección de seguridad, Toma de muestra, Caminata y Acopio.
  - **Mantención**: Mantención de líneas, que abre su formulario (→) en vez de arrastrarse.
- Cada *Fila de evento* (⠿) se arrastra a la calle donde ocurre; con teclado, Enter o Espacio la deja lista para soltar.
- **Solo un tramo de la calle**: al soltar un bloqueo se elige desde qué zanja hasta cuál (abre *Popover · Tramo*).
- **En curso · N**: *Tarjetas de evento*; cada una abre el evento para editarlo o ubicarlo en el mapa.
- **Solo lectura**: solo la lista En curso.
        `,
      },
    },
  },
  render: (args) => {
    const [tramo, setTramo] = useState(false);
    return <PanelEventos {...args} soloTramo={tramo} onSoloTramo={(v) => { args.onSoloTramo?.(v); setTramo(v); }} />;
  },
} satisfies Meta<typeof PanelEventos>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Modificar: Story = {};

export const SoloLectura: Story = { name: 'Solo lectura', args: { soloLectura: true } };

export const SinEventos: Story = { name: 'Sin eventos en curso', args: { enCurso: [] } };
