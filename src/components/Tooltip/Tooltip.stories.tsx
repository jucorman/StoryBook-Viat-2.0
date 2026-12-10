import type { Meta, StoryObj } from '@storybook/react';
import { Info } from 'lucide-react';
import { Tooltip, TooltipBubble } from './Tooltip';
import { IconButton } from '../IconButton/IconButton';
import { Button } from '../Button/Button';

const meta = {
  title: 'Átomos/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: {
    content: 'Zanja 4',
    placement: 'top',
    children: <Button variant="secondary">Pasa el cursor</Button>,
  },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom', 'right', 'left'] },
    children: { control: false },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Tooltip informativo (no interactivo) · Figma **Tooltip** (1395:21).\n\nAparece en hover, foco o arrastre y desaparece solo (también con Esc). Usos: valor del tirador del riel, «Soltar en Calle 7 · Zanja 4» al arrastrar en el mapa. Nunca pongas acciones dentro: para eso usa Popover.\n\n`placement="top"` (Figma: Arriba) = el globo va arriba y la flecha apunta hacia abajo al elemento.',
      },
    },
  },
  decorators: [(Story) => <div style={{ padding: 48 }}><Story /></div>],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Interactivo: Story = {};

export const ConIconButton: Story = {
  name: 'Sobre un Icon Button',
  args: { content: 'Información del turno', children: <IconButton icon={Info} label="Información del turno" /> },
};

export const Posiciones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
      <TooltipBubble placement="top">Zanja 4</TooltipBubble>
      <TooltipBubble placement="bottom">Zanja 4</TooltipBubble>
      <TooltipBubble placement="right">Zanja 4</TooltipBubble>
      <TooltipBubble placement="left">Zanja 4</TooltipBubble>
    </div>
  ),
};
