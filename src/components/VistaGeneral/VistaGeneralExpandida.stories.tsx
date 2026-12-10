import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { VistaGeneralExpandida } from './VistaGeneralExpandida';
import * as d from './datos';

const meta = {
  title: 'Organismos/Vista general expandida',
  component: VistaGeneralExpandida,
  tags: ['autodocs'],
  args: {
    titulo: 'Vista general · Nivel acarreo Norte',
    subtitulo: '48 equipos en el mapa · Turno A · 08:00–20:00',
    hora: '14:32',
    conteos: d.conteos,
    sectores: d.sectores,
    lineas: d.lineas,
    fueraDeServicio: d.fueraDeServicio,
    sinPosicionar: [],
    sinOperador: d.sinOperador,
    cambios: d.cambios,
    restricciones: d.restricciones,
    onFiltrar: fn(),
    onSector: fn(),
    onSeleccionarCambio: fn(),
    onVerHistorial: fn(),
    onVerRestricciones: fn(),
    onSalir: fn(),
  },
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Vista general a pantalla completa (1600px), para monitor de sala. Figma: `Panel Vista general` · vista expandida (1930:72414).' } },
  },
} satisfies Meta<typeof VistaGeneralExpandida>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const ConSinPosicionar: Story = { name: 'Con sin posicionar', args: { sinPosicionar: d.sinPosicionar } };
