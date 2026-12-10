import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Select } from './Select';

const operadores = [
  { value: 'gg', label: 'Gabriel González' },
  { value: 'pv', label: 'Patricio Valenzuela' },
  { value: 'aa', label: 'Alejandro Alzamora' },
  { value: 'mr', label: 'María Rojas', disabled: true },
];

const meta = {
  title: 'Organismos/Select',
  component: Select,
  tags: ['autodocs'],
  args: {
    label: 'Operador',
    placeholder: 'Seleccionar operador…',
    options: operadores,
    onChange: fn(),
  },
  argTypes: {
    label: { control: 'text' },
    helper: { control: 'text' },
    error: { control: 'text' },
    options: { control: false },
  },
  decorators: [(Story) => <div style={{ width: 280, minHeight: 240 }}><Story /></div>],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Selector de una opción · Figma **Select** (99:12), **Select (Open)** (99:16) y **Select Field** (659:1656).

El menú es propio (no el \`<select>\` nativo) para respetar el diseño: superficie con borde, radio 12, ítems de 40px en Body XS/Medium.

**Teclado**: ↑/↓ abren y recorren, Enter/Espacio eligen, Esc cierra, Inicio/Fin van a los extremos y escribir una letra salta a la opción que empieza con ella. Usa el patrón ARIA *combobox + listbox*.

Con \`name\`, agrega un \`<input type="hidden">\` para formularios nativos.
        `,
      },
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Filled: Story = { args: { defaultValue: 'gg' } };
export const Open: Story = { args: { defaultValue: 'gg', defaultOpen: true } };
export const Error: Story = { args: { defaultValue: 'gg', error: 'Gabriel González ya tiene un equipo asignado en este turno.' } };
export const Disabled: Story = { args: { disabled: true, helper: 'Elige primero un equipo.' } };
export const ReadOnly: Story = { name: 'Read-only', args: { readOnly: true, defaultValue: 'gg' } };

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 280px)', gap: 24, paddingBottom: 180 }}>
      <Select label="Default" options={operadores} placeholder="Seleccionar operador…" />
      <Select label="Filled" options={operadores} defaultValue="gg" />
      <Select label="Hover" options={operadores} placeholder="Seleccionar operador…" data-state="hover" />
      <Select label="Focus" options={operadores} placeholder="Seleccionar operador…" data-state="focus" />
      <Select label="Error" options={operadores} defaultValue="gg" error="Ya tiene un equipo asignado." />
      <Select label="Disabled" options={operadores} placeholder="Seleccionar operador…" disabled />
      <Select label="Read-only" options={operadores} defaultValue="gg" readOnly />
      <Select label="Open" options={operadores} defaultValue="gg" defaultOpen />
    </div>
  ),
};
