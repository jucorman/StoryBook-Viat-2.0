import type { Meta, StoryObj } from '@storybook/react';
import { Tirador } from './Tirador';

const meta = {
  title: 'Átomos/Tirador',
  component: Tirador,
  tags: ['autodocs'],
  args: { estado: 'default' },
  argTypes: { estado: { control: 'inline-radio', options: ['default', 'hover', 'focus', 'arrastrando'] } },
  parameters: { docs: { description: { component: 'Tirador de rango del Riel de zanjas. Figma: `Tirador` (1395:31).' } } },
} satisfies Meta<typeof Tirador>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Estados: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 32 }}>
      {(['default', 'hover', 'focus', 'arrastrando'] as const).map((e) => (
        <div key={e} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
          <Tirador estado={e} />
          <span style={{ fontSize: 12, color: 'var(--color-text-secundary)', fontFamily: 'var(--typography-family-body)' }}>{e}</span>
        </div>
      ))}
    </div>
  ),
};
