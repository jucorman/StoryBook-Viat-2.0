import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Topbar } from './Topbar';
import { ChipNivel, type SectorOpcion } from './ChipNivel';
import { MenuLateral } from '../MenuLateral/MenuLateral';
import type { Equipo } from '../Buscador/FilaDeResultado';

const sectores: SectorOpcion[] = [
  { id: 'todos', nombre: 'Todos los sectores' },
  { id: 'norte', nombre: 'Norte' },
  { id: 'sur', nombre: 'Sur', nota: 'Restringido' },
  { id: 's04', nombre: 'Zona S04', nota: 'En revisión' },
];

const equipos: Equipo[] = [
  { id: 'p18', nombre: 'Pala 18', estado: 'operativo', calle: 'Calle 12', sector: 'Norte' },
  { id: 'p12', nombre: 'Pala 12', estado: 'fuera-de-servicio', calle: 'Calle 7', sector: 'Norte' },
  { id: 'd04', nombre: 'Dumper 04', estado: 'estacionado', calle: 'Calle 5', sector: 'Sur' },
  { id: 'j12', nombre: 'Jumbo Radial 12', estado: 'operativo', calle: 'Calle 14', sector: 'Norte' },
];

function NivelControlado(props: { onCambiar?: (id: string) => void }) {
  const [valor, setValor] = useState('norte');
  return { sectores, valor, onCambiar: (id: string) => { props.onCambiar?.(id); setValor(id); }, onMasOpciones: fn() };
}

const meta = {
  title: 'Organismos/Topbar',
  component: Topbar,
  tags: ['autodocs'],
  args: {
    iniciales: 'JC',
    usuario: 'Juan Cortés',
    actualizado: '14:32',
    onPerfil: fn(),
  },
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Barra superior de VIAT · Figma **Topbar** (604:2546). 64px de alto.

De izquierda a derecha:
1. **Marca**: logo Codelco, separador y nombre del producto.
2. **Chip Nivel**: sector visible en el mapa. Abre *Popover · Sectores* (↑↓, Inicio/Fin, Esc).
3. **Buscador** de equipos (560px).
4. **Actualizado HH:MM** en mono y **avatar** con las iniciales, que abre el perfil.

Chip Nivel aún está *pendiente* en Figma: su versión en código es provisoria.
        `,
      },
    },
  },
  render: (args) => {
    const nivel = NivelControlado({});
    return <Topbar {...args} nivel={nivel} buscador={{ equipos, sectorActual: sectores.find((s) => s.id === nivel.valor)?.nombre }} />;
  },
} satisfies Meta<typeof Topbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Minima: Story = {
  name: 'Solo marca y perfil',
  render: (args) => <Topbar {...args} actualizado={undefined} />,
};

export const SectoresAbiertos: Story = {
  name: 'Chip Nivel · abierto',
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ height: 320 }}>
      <ChipNivel sectores={sectores} valor="norte" defaultAbierto onCambiar={fn()} onMasOpciones={fn()} />
    </div>
  ),
};

export const ConMenuLateral: Story = {
  name: 'Con menú lateral',
  render: (args) => {
    const nivel = NivelControlado({});
    const [activo, setActivo] = useState<string | null>('equipos');
    return (
      <div style={{ display: 'grid', gridTemplateRows: '64px 1fr', height: 560 }}>
        <Topbar {...args} nivel={nivel} buscador={{ equipos }} />
        <div style={{ display: 'grid', gridTemplateColumns: '72px 1fr', minHeight: 0 }}>
          <MenuLateral activo={activo} onSeleccionar={(id) => setActivo((a) => (a === id ? null : id))} />
          <div style={{ background: 'var(--color-background-canvas)', display: 'grid', placeItems: 'center' }} className="t-body-xs-regular">
            <span style={{ color: 'var(--color-text-secundary)' }}>{activo ? `Panel: ${activo}` : 'Mapa'}</span>
          </div>
        </div>
      </div>
    );
  },
};
