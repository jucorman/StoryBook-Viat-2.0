import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PanelEquipos, type EquipoPanel } from './PanelEquipos';
import { GrupoDeEquipos } from './GrupoDeEquipos';
import { FilaDeEquipo } from '../FilaDeEquipo/FilaDeEquipo';

const tipos = ['dumper', 'lhd', 'jumbo'] as const;
const nombreTipo = { dumper: 'Dumper', lhd: 'LH', jumbo: 'Jumbo' };
const operadores = ['por ti', 'por J. Sánchez', 'por L. Gómez', 'por P. Martínez'];
const sectores = ['Norte', 'Sur', 'Este', 'Oeste'];

/** 50 equipos: F/S, operativos y estacionados según los conteos dados; el resto sin posicionar. */
function flota({ fs, op, est }: { fs: number; op: number; est: number }): EquipoPanel[] {
  return Array.from({ length: 50 }, (_, i) => {
    const tipo = tipos[i % 3];
    const estado = i < fs ? 'fuera-de-servicio' : i < fs + op ? 'operativo' : i < fs + op + est ? 'estacionado' : 'sin-posicionar';
    const n = 10 + ((i * 37) % 90);
    return {
      id: `${tipo}-${n}-${i}`,
      nombre: `${nombreTipo[tipo]} ${n}`,
      tipo,
      estado,
      ...(estado === 'sin-posicionar'
        ? {}
        : { detalle: `Calle ${(i % 30) + 1} · ${operadores[i % 4]}`, sector: sectores[i % 4] }),
      ...(i === 0 ? { notificacion: 'alerta' as const } : i === fs + 1 ? { notificacion: 2 } : {}),
    };
  });
}

const enCurso = flota({ fs: 4, op: 33, est: 10 });
const inicio = flota({ fs: 0, op: 0, est: 0 });

const meta = {
  title: 'Organismos/Panel Equipos',
  component: PanelEquipos,
  tags: ['autodocs'],
  args: {
    equipos: enCurso,
    onSeleccionar: fn(),
    onCambiarOperador: fn(),
    onArrastrar: fn(),
    onCerrar: fn(),
  },
  argTypes: {
    fase: { control: 'inline-radio', options: [undefined, 'puesta-en-marcha', 'turno-en-curso'] },
    equipos: { control: false },
  },
  decorators: [(Story) => <div style={{ height: 760, display: 'flex' }}><Story /></div>],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Panel lateral de equipos del turno · Figma **Panel Equipos** (917:1274), **Grupo de equipos** (1721:6902), **Grupo · Sin posicionar** (1617:2753) y **Panel Equipos · Cargando** (1842:5730).

**Fases**
- **Puesta en marcha** (mapa casi vacío): *Sin posicionar* abierto y primero, con la instrucción, un buscador que filtra por número (p. ej. «D27»), filas arrastrables al mapa y «Ver los N equipos ↓» si la lista viene recortada.
- **Turno en curso**: Fuera de servicio (abierto si hay alguno) → Operativos (con «Cambiar operador») → Estacionados; *Sin posicionar* compacto al final.
- Si no se indica la fase, se elige sola: *Puesta en marcha* si más del 25% está sin posicionar (regla sugerida en Figma, por validar).

**Estados diferenciados (16 nov)**: cada grupo lleva indicador de estado en el encabezado, conteo en color de etiqueta y franja izquierda de 3px con \`color/marker/*\` sobre un fondo suave.

**Solo lectura**: sin arrastre ni «Cambiar operador»; el subtítulo lo indica.

Cada grupo es un botón con \`aria-expanded\`; las filas se activan con Enter o Espacio.
        `,
      },
    },
  },
} satisfies Meta<typeof PanelEquipos>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TurnoEnCurso: Story = { name: 'Turno en curso' };

export const PuestaEnMarcha: Story = {
  name: 'Puesta en marcha',
  args: { equipos: inicio },
};

export const SoloLectura: Story = {
  name: 'Solo lectura',
  args: { soloLectura: true },
};

export const Cargando: Story = {
  args: { cargando: true },
};

export const ConSeleccion: Story = {
  name: 'Con selección',
  render: (args) => {
    const [activo, setActivo] = useState<string | null>(enCurso[1].id);
    return (
      <PanelEquipos
        {...args}
        equipoActivo={activo}
        onSeleccionar={(e) => {
          args.onSeleccionar?.(e);
          setActivo((a) => (a === e.id ? null : e.id));
        }}
      />
    );
  },
};

export const MatrizGrupo: Story = {
  name: 'Matriz · Grupo de equipos',
  parameters: { layout: 'padded', controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 288px)', gap: 16, alignItems: 'start' }}>
      {(
        [
          ['fuera-de-servicio', 'Fuera de servicio', 2],
          ['operativo', 'Operativos', 33],
          ['estacionado', 'Estacionados', 8],
          ['sin-posicionar', 'Sin posicionar', 3],
        ] as const
      ).map(([estado, titulo, conteo]) => (
        <div key={estado} style={{ display: 'grid', gap: 12 }}>
          <GrupoDeEquipos estado={estado} titulo={titulo} conteo={conteo} />
          <GrupoDeEquipos estado={estado} titulo={titulo} conteo={conteo} defaultAbierto>
            <FilaDeEquipo nombre="Jumbo 009" tipo="jumbo" estado={estado} detalle="Calle 14 · por ti" sector="MB S2" />
            <FilaDeEquipo nombre="Dumper 342" tipo="dumper" estado={estado} detalle="Calle 32 · por J. Sánchez" sector="Este" />
          </GrupoDeEquipos>
        </div>
      ))}
    </div>
  ),
};
