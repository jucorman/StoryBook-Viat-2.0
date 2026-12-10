import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Calendar, Ellipsis, Lock, LockOpen, Minus, Plus, Trash2, X, type LucideIcon } from 'lucide-react';
import { IconButton } from './IconButton';
import { StateGrid } from '../../docs/StateGrid';

const icons: Record<string, LucideIcon> = {
  Plus,
  Close: X,
  Calendar,
  Lock,
  Minus,
  'Lock open': LockOpen,
  Trash: Trash2,
  Ellipsis,
};

const meta = {
  title: 'Átomos/Icon Button',
  component: IconButton,
  tags: ['autodocs'],
  args: { icon: Plus, label: 'Agregar', onClick: fn() },
  argTypes: {
    icon: {
      options: Object.keys(icons),
      mapping: icons,
      control: { type: 'select' },
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Botón cuadrado de 36px con ícono Lucide de 20px (`color/text/secundary`). Hover pinta el fondo con `color/border/default`; foco con borde de 1.5px `color/focus/ring`. · Figma **Icon Button** (78:17).\n\n`label` es obligatorio: se usa como `aria-label` y tooltip nativo, ya que el botón no tiene texto visible.',
      },
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true } };

export const MatrizDeEstados: Story = {
  name: 'Matriz de estados',
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => (
    <StateGrid
      columns={Object.keys(icons)}
      rows={['Default', 'Hover', 'Focus']}
      render={(state, icon) => <IconButton icon={icons[icon]} label={icon} data-state={state.toLowerCase()} />}
    />
  ),
};
