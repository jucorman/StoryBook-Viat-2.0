import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Buscador } from './Buscador';
import type { Equipo } from './FilaDeResultado';

const equipos: Equipo[] = [
  { id: 'p18', nombre: 'Pala 18', estado: 'operativo', calle: 'Calle 12', sector: 'Norte' },
  { id: 'p12', nombre: 'Pala 12', estado: 'fuera-de-servicio', calle: 'Calle 7', sector: 'Norte' },
  { id: 'p15', nombre: 'Pala 15', estado: 'estacionado', calle: 'Calle 3', sector: 'Sur' },
  { id: 'p10', nombre: 'Pala 10', estado: 'sin-posicionar' },
  { id: 'd04', nombre: 'Dumper 04', estado: 'estacionado', calle: 'Calle 5', sector: 'Sur' },
  { id: 'd11', nombre: 'Dumper 11', estado: 'operativo', calle: 'Calle 9', sector: 'Norte' },
  { id: 'j12', nombre: 'Jumbo Radial 12', estado: 'operativo', calle: 'Calle 14', sector: 'Norte' },
];

const meta = {
  title: 'Organismos/Buscador',
  component: Buscador,
  tags: ['autodocs'],
  args: { equipos, sectorActual: 'Norte', recientes: [equipos[0], equipos[4]], onSelect: fn() },
  decorators: [(Story) => <div style={{ width: 380, minHeight: 300 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Buscador de equipos del Topbar · Figma **Buscador** (795:210). Usa *Text Input_buscador* y *Fila de resultado*.

**Flujo**
1. **Reposo**: placeholder y lupa.
2. **Foco vacío**: búsquedas recientes.
3. **Escribiendo**: coincidencias agrupadas por el sector del Chip Nivel (\`sectorActual\`), primero las del sector y luego «En otros sectores». Máximo ~8 visibles. Cada palabra buscada se marca en negrita (*pa 1* → **Pa**la **1**8).
4. **Sin resultados**: mensaje accionable con lo que se buscó.
5. **Equipo elegido**: el campo muestra el equipo y una ✕ para limpiar; \`onSelect\` centra el mapa y abre la ficha.

**Teclado**: ↑↓ recorrer · Enter ir al equipo · Esc cerrar (un segundo Esc limpia). Patrón ARIA *combobox* con *listbox* agrupado.
        `,
      },
    },
  },
} satisfies Meta<typeof Buscador>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Reposo: Story = {};
export const FocoVacio: Story = { name: 'Foco vacío (recientes)', args: { defaultOpen: true } };
export const Escribiendo: Story = { args: { defaultQuery: 'pa 1', defaultOpen: true } };
export const SinResultados: Story = { name: 'Sin resultados', args: { defaultQuery: 'pala 81', defaultOpen: true } };
