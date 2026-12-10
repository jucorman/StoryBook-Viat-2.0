import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Stepper } from './Stepper';

const meta = {
  title: 'Moléculas/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  args: { 'aria-label': 'Desde (zanja)', defaultValue: 12, min: 1, max: 40, onChange: fn() },
  parameters: {
    docs: {
      description: {
        component: `
Selector numérico − / + · Figma **Stepper** (1391:126161). Se usa en *Popover · Tramo* para Desde/Hasta (zanjas).

- El valor se puede **editar escribiendo**; se ajusta al rango al salir del campo o con Enter.
- **Teclado**: ↑↓ suman o restan \`step\`, RePág/AvPág de a 10, Inicio/Fin van al mínimo y máximo.
- **Mín / Máx**: en el primer valor se deshabilita «−» y en el último «+».
- El campo tiene \`role="spinbutton"\` con \`aria-valuenow/min/max\`. Los botones quedan fuera del orden de tabulación porque el teclado ya cubre lo mismo.
        `,
      },
    },
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Minimo: Story = { name: 'Mín', args: { defaultValue: 1 } };
export const Maximo: Story = { name: 'Máx', args: { defaultValue: 40 } };

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
      {[
        ['Default', {}],
        ['Hover', { 'data-state': 'hover' as const }],
        ['Focus', { 'data-state': 'focus' as const }],
        ['Mín', { defaultValue: 1 }],
        ['Máx', { defaultValue: 40 }],
      ].map(([nombre, props]) => (
        <div key={nombre as string} style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
          <span className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{nombre as string}</span>
          <Stepper aria-label={`Ejemplo ${nombre}`} defaultValue={12} min={1} max={40} {...(props as object)} />
        </div>
      ))}
    </div>
  ),
};
