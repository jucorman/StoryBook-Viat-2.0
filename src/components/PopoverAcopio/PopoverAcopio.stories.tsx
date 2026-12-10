import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { PopoverAcopio } from './PopoverAcopio';

const historial = [
  { hora: '14:20', cambio: '+1 → 3', autor: 'J. Soto' },
  { hora: '11:05', cambio: '−1 → 2', autor: 'M. Rojas' },
  { hora: '08:40', cambio: 'Creado con 3', autor: 'J. Soto' },
];

const meta = {
  title: 'Organismos/Popover · Acopio',
  component: PopoverAcopio,
  tags: ['autodocs'],
  args: {
    ubicacion: 'Calle 12 · N41',
    baldadas: 3,
    pexOrigen: 'N41 · C12-04',
    motivo: 'Espera de carguío',
    historial,
    onActualizar: fn(),
    onCerrarAcopio: fn(),
    onClose: fn(),
  },
  parameters: {
    docs: {
      description: {
        component: `
Detalle de un acopio en una calle · Figma **Popover · Acopio** (2419:270). Basado en el Manual de usuario VIAT (slides 30-31); *datos de ejemplo, flujo a validar con el cliente*.

**Flujo**
1. **Detalle**: total de baldadas, PEX de origen, motivo e historial. «Actualizar» deshabilitado.
2. **Ajustando**: con − / + el total muestra el resultado antes de guardar («3 → 2 baldadas») y aparecen Cancelar / Actualizar.
3. **Actualizado**: el movimiento queda primero en el historial («Ahora · −1 → 2 · Tú»), destacado.
4. **Sin baldadas**: si el total llega a 0, un Aviso propone **Cerrar acopio** o **Mantener**.

Prueba el flujo completo en la historia *Detalle*.
        `,
      },
    },
  },
} satisfies Meta<typeof PopoverAcopio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Detalle: Story = {};
export const SinBaldadas: Story = {
  name: 'Sin baldadas',
  args: { baldadas: 0, historial: [{ hora: 'Ahora', cambio: '−3 → 0', autor: 'Tú' }, ...historial] },
};
