import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { NuevaNota } from './NuevaNota';

const meta = {
  title: 'Moléculas/Nueva nota',
  component: NuevaNota,
  tags: ['autodocs'],
  args: { onPublicar: fn() },
  decorators: [(Story) => <div style={{ width: 288 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Composición de una nota de turno · Figma **Nueva nota** (1447:95).

Textarea (máx. 200 caracteres, con contador) + **Fijar con candado** (Toggle) + **Publicar**.
- *Vacía*: Publicar deshabilitado.
- *Escribiendo*: Publicar se habilita.
- *Fijar*: con el interruptor activo, la ayuda cambia a «No expira» y la nota se publica fijada.
        `,
      },
    },
  },
} satisfies Meta<typeof NuevaNota>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vacia: Story = { name: 'Vacía' };
export const Escribiendo: Story = { args: { defaultValue: 'Pala L2 con falla hidráulica: mantención llega 08:00.' } };
export const Fijar: Story = { args: { defaultValue: 'Pala L2 con falla hidráulica: mantención llega 08:00.', defaultFijada: true } };
