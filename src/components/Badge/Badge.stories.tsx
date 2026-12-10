import type { Meta, StoryObj } from '@storybook/react';
import { Badge, type BadgeStatus } from './Badge';

const meta = {
  title: 'Átomos/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: { status: 'operativo' },
  argTypes: {
    status: {
      control: 'select',
      options: ['operativo', 'estacionado', 'fuera-de-servicio', 'sin-posicionar', 'pendiente'],
    },
    children: { control: 'text' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Chip de estado de equipo/recurso en VIAT · Figma **Badge** (25:48).\n\nOperativo (verde), Estacionado (ámbar), Fuera de servicio (rojo); Sin posicionar y Pendiente en neutro. Colores desde `color/etiquetas/*`. El color nunca es la única señal: siempre acompaña un texto.',
      },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Operativo: Story = {};
export const Estacionado: Story = { args: { status: 'estacionado' } };
export const FueraDeServicio: Story = { name: 'Fuera de servicio', args: { status: 'fuera-de-servicio' } };
export const SinPosicionar: Story = { name: 'Sin posicionar', args: { status: 'sin-posicionar' } };
export const Pendiente: Story = { args: { status: 'pendiente' } };

export const TodosLosEstados: Story = {
  name: 'Todos los estados',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {(['operativo', 'estacionado', 'fuera-de-servicio', 'sin-posicionar', 'pendiente'] as BadgeStatus[]).map((s) => (
        <Badge key={s} status={s} />
      ))}
    </div>
  ),
};
