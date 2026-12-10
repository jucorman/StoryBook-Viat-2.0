import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PanelVistaGeneral } from './PanelVistaGeneral';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import * as d from './datos';

const meta = {
  title: 'Organismos/Panel Vista general',
  component: PanelVistaGeneral,
  tags: ['autodocs'],
  args: {
    subtitulo: 'Norte · Turno A · Actualizado 14:32',
    conteos: d.conteos,
    atencion: d.atencionPanel,
    totalAtencion: 9,
    cambios: d.cambios.slice(0, 3),
    totalCambios: 5,
    sectores: d.sectores,
    lineas: d.lineas,
    restricciones: d.restricciones,
    tipos: d.tipos,
    onFiltrar: fn(),
    onSeleccionarCambio: fn(),
    onVerCambios: fn(),
    onSector: fn(),
    onExpandir: fn(),
  },
  decorators: [(Story) => <div style={{ height: 1000, display: 'flex' }}><Story /></div>],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Resumen del nivel en 320px. Las tarjetas filtran el mapa por estado; las filas de cambio centran el mapa en el equipo; el ícono ⤢ abre la vista expandida. Figma: `Panel Vista general` (807:10).' } },
  },
} satisfies Meta<typeof PanelVistaGeneral>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SinAlertas: Story = {
  name: 'Sin fuera de servicio',
  args: { conteos: { operativo: 40, estacionado: 8, 'fuera-de-servicio': 0, 'sin-posicionar': 0 }, totalAtencion: 0, atencion: [] },
};

export const Interactivo: Story = {
  render: (args) => {
    const [filtro, setFiltro] = useState<EstadoEquipo | null>(null);
    return <PanelVistaGeneral {...args} filtro={filtro} onFiltrar={(e) => setFiltro((f) => (f === e ? null : e))} />;
  },
};
