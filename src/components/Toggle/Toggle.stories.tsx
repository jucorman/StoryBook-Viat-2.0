import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Toggle } from './Toggle';
import { StateGrid } from '../../docs/StateGrid';

const meta = {
  title: 'Átomos/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  args: { label: 'Mostrar capa de equipos', defaultChecked: true, onChange: fn() },
  parameters: {
    docs: {
      description: {
        component:
          'Interruptor On/Off · Figma **Toggle** (15:10).\n\nOn = pista naranja (`color/accent/orange`) con perilla a la derecha; Off = pista gris (`color/background/raised`) con borde y perilla a la izquierda. Se expone como `role="switch"` con `aria-checked`. Úsalo para cambios que se aplican de inmediato; para opciones que se confirman con un botón, usa Checkbox.',
      },
    },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const On: Story = {};
export const Off: Story = { args: { defaultChecked: false } };
export const Disabled: Story = { args: { disabled: true, defaultChecked: false } };

export const MatrizDeEstados: Story = {
  name: 'Matriz de estados',
  parameters: { controls: { disable: true } },
  render: () => (
    <StateGrid
      columns={['On', 'Off', 'Hover', 'Focus', 'Disabled']}
      rows={['Toggle']}
      render={(_, state) => (
        <Toggle
          label={state}
          checked={state === 'On'}
          disabled={state === 'Disabled'}
          data-state={state.toLowerCase()}
        />
      )}
    />
  ),
};
