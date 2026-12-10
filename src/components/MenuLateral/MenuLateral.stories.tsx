import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { MenuLateral, RailItem, itemsMenuVIAT } from './MenuLateral';

const meta = {
  title: 'Organismos/Menú lateral',
  component: MenuLateral,
  tags: ['autodocs'],
  args: { activo: 'equipos', onSeleccionar: fn() },
  argTypes: {
    activo: { control: 'select', options: [null, ...itemsMenuVIAT.map((i) => i.id)] },
    items: { control: false },
  },
  decorators: [(Story) => <div style={{ height: 540 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Rail de navegación de 72px · Figma **menu lateral** (790:2719) con **WF/Rail Item** (600:18).

- Cada ítem abre su panel: **Equipos** (posicionar), **Eventos** (activos, nuevo evento y mantención de línea), **Turno**, **Resumen** e **Historial**.
- Decisión 26-oct-2026 (wireframe 04A): **sin botón Acción (+)**; las acciones del turno viven en el rail, a un clic.
- Estados del ítem: Default, Hover, Focus (anillo de 2px), Activo (fondo naranja suave, barra lateral y texto naranja) y Activo + Hover.
- El ítem activo se anuncia con \`aria-current="page"\`.
- Íconos: *equipo*, *edit_road*, *repeat* y *dashboard* son glifos propios del DS; Historial usa Lucide *history*.
        `,
      },
    },
  },
} satisfies Meta<typeof MenuLateral>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Interactivo: Story = {
  render: (args) => {
    const [activo, setActivo] = useState<string | null>('equipos');
    return (
      <MenuLateral
        {...args}
        activo={activo}
        onSeleccionar={(id) => {
          args.onSeleccionar?.(id);
          setActivo((a) => (a === id ? null : id));
        }}
      />
    );
  },
  parameters: { docs: { description: { story: 'Clic en el ítem activo cierra su panel (ningún ítem activo).' } } },
};

export const MatrizRailItem: Story = {
  name: 'Matriz · Rail Item',
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <div style={{ height: 'auto' }}><Story /></div>],
  render: () => {
    const { label, icono } = itemsMenuVIAT[0];
    const estados = [
      { nombre: 'Default', props: {} },
      { nombre: 'Hover', props: { 'data-state': 'hover' as const } },
      { nombre: 'Focus', props: { 'data-state': 'focus' as const } },
      { nombre: 'Activo', props: { activo: true } },
      { nombre: 'Activo + Hover', props: { activo: true, 'data-state': 'hover' as const } },
      { nombre: 'Disabled', props: { disabled: true } },
    ];
    return (
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {estados.map((e) => (
          <div key={e.nombre} style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
            <div style={{ background: 'var(--color-background-surface)' }}>
              <RailItem label={label} icono={icono} {...e.props} />
            </div>
            <span className="t-caption-regular" style={{ color: 'var(--color-text-secundary)' }}>{e.nombre}</span>
          </div>
        ))}
      </div>
    );
  },
};
