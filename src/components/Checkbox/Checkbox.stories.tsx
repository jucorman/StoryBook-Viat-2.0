import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Checkbox } from './Checkbox';
import { StateGrid } from '../../docs/StateGrid';

const meta = {
  title: 'Átomos/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { label: 'Línea 1', onChange: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Checkbox de 20px · Figma **Checkbox** (101:8) y **Checkbox Field** (673:34).\n\nCon `label`, toda la fila es el área de clic (alto mínimo 32px, WCAG 2.5.8 ≥ 24px) y el hover pinta la fila completa para mostrar el área interactiva. Usa un `<input type="checkbox">` nativo, así que funciona con teclado y lectores de pantalla.',
      },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const Error: Story = { args: { invalid: true } };
export const SoloCaja: Story = { name: 'Solo caja (sin label)', args: { label: undefined, 'aria-label': 'Seleccionar fila' } };

export const MatrizDeEstados: Story = {
  name: 'Matriz de estados',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <StateGrid
      columns={['Unchecked', 'Checked', 'Disabled', 'Hover', 'Focus', 'Error']}
      rows={['Checkbox', 'Checkbox Field']}
      render={(row, state) => (
        <Checkbox
          label={row === 'Checkbox Field' ? 'Línea 1' : undefined}
          aria-label={row === 'Checkbox' ? state : undefined}
          checked={state === 'Checked'}
          readOnly
          disabled={state === 'Disabled'}
          invalid={state === 'Error'}
          data-state={state.toLowerCase()}
        />
      )}
    />
  ),
};
