import type { Meta, StoryObj } from '@storybook/react';
import { Scrollbar } from './Scrollbar';

const meta = {
  title: 'Átomos/Scrollbar',
  component: Scrollbar,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: 'Barra de desplazamiento del DS sobre el scroll nativo. Figma: `Scrollbar` (1710:256054).' } } },
} satisfies Meta<typeof Scrollbar>;
export default meta;
type Story = StoryObj<typeof meta>;

const caja = { border: '1px solid var(--color-border-default)', borderRadius: 8, padding: 12, fontFamily: 'var(--typography-family-body)', fontSize: 14 } as const;

export const Vertical: Story = {
  args: {
    'aria-label': 'Lista con scroll vertical',
    style: { ...caja, height: 200, width: 220 },
    children: Array.from({ length: 20 }, (_, i) => <p key={i} style={{ margin: '0 0 8px' }}>Dumper DP{String(i + 1).padStart(3, '0')}</p>),
  },
};
export const Horizontal: Story = {
  args: {
    direccion: 'horizontal',
    'aria-label': 'Fila con scroll horizontal',
    style: { ...caja, width: 300 },
    children: <div style={{ display: 'flex', gap: 16, width: 900 }}>{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ whiteSpace: 'nowrap' }}>Calle {i + 1}</span>)}</div>,
  },
};
