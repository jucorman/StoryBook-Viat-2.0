import type { Meta, StoryObj } from '@storybook/react';
import { LineStatusIndicator } from './LineStatusIndicator';

const meta = {
  title: 'Átomos/Line Status Indicator',
  component: LineStatusIndicator,
  tags: ['autodocs'],
  args: { nombre: 'Línea 1', operativa: true },
  parameters: { docs: { description: { component: 'Estado de una línea de transporte. Figma: `Line Status Indicator` (235:11).' } } },
} satisfies Meta<typeof LineStatusIndicator>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Verde: Story = {};
export const Rojo: Story = { args: { operativa: false } };
