import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PopoverTramo } from './PopoverTramo';

const meta = {
  title: 'Organismos/Popover · Tramo',
  component: PopoverTramo,
  tags: ['autodocs'],
  args: { calle: 'Calle 7', nivel: 'N41', total: 24, defaultValue: [4, 12], onConfirm: fn(), onCancel: fn() },
  parameters: {
    docs: {
      description: {
        component: `
Popover anclado a la calle para elegir el tramo de un **bloqueo parcial** (solo monitor) · Figma **Popover · Tramo** (1393:11297).

**Qué → dónde → cuánto.** Un solo control: el Riel de zanjas.
- «Desde» se precarga donde se soltó el evento (\`defaultValue\`).
- **Resultado, botón y riel** comparten un mismo valor: «Z4 → Z12» y «Confirmar Z4–Z12».
- **Bloquear calle completa** llena Z1–Zn; se deshace con **Volver a Z4–Z12**.
- **Conflicto**: si la calle ya tiene un bloqueo, un Aviso de advertencia explica que se reemplaza.
- Esc o la ✕ cancelan.

Compuesto por: Encabezado de evento, Riel de zanjas (Tirador + Tooltip), Enlace, Button y Aviso.
        `,
      },
    },
  },
} satisfies Meta<typeof PopoverTramo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reposo: Story = {};
export const CalleCompleta: Story = { name: 'Calle completa', args: { defaultValue: [1, 24] } };
export const Conflicto: Story = { args: { defaultValue: [1, 24], conflicto: 'Z15–Z18' } };
