import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { RielDeZanjas } from './RielDeZanjas';

const meta = {
  title: 'Moléculas/Riel de zanjas',
  component: RielDeZanjas,
  tags: ['autodocs'],
  args: { total: 24, defaultValue: [4, 12], label: 'Tramo a bloquear', onChange: fn() },
  decorators: [(Story) => <div style={{ width: 320 }}><Story /></div>],
  parameters: {
    docs: {
      description: {
        component: `
Selector de rango sobre zanjas ordenadas (Z1…Zn) · Figma **Riel de zanjas** (1396:159) y **Tirador** (1395:31).

- **Pista + marcas + tramo + 2 tiradores**. El número de zanjas es dinámico (\`total\`).
- Los tiradores se **ajustan a la zanja más cercana**. Al hacer clic en la pista se mueve el tirador más cercano.
- Tooltip **«Zanja N»** sobre el tirador activo en hover, foco o arrastre.
- **Tirador**: área de 24×24 con el centro como ancla. El círculo crece en Hover (16) y Arrastrando (18 + halo); Focus muestra el anillo de foco.
- **Teclado**: Tab entre tiradores, ←/→ mueven una zanja, RePág/AvPág cinco, Inicio/Fin a los extremos. Cada tirador es un \`role="slider"\` con \`aria-valuetext="Zanja N"\`.
- «Desde» siempre queda antes que «Hasta» (mínimo un tramo).
        `,
      },
    },
  },
} satisfies Meta<typeof RielDeZanjas>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const CalleCompleta: Story = { name: 'Calle completa', args: { defaultValue: [1, 24] } };
export const UnTramo: Story = { name: 'Un tramo (Z4–Z5)', args: { defaultValue: [4, 5] } };

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  decorators: [(Story) => <Story />],
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: '16px 40px' }}>
      {([
        ['Reposo', undefined],
        ['Hover', { tirador: 1, estado: 'hover' }],
        ['Focus', { tirador: 1, estado: 'focus' }],
        ['Arrastrando', { tirador: 1, estado: 'arrastrando' }],
      ] as const).map(([n, s]) => (
        <div key={n}>
          <span className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{n}</span>
          <RielDeZanjas total={24} defaultValue={[4, 12]} data-state={s} />
        </div>
      ))}
    </div>
  ),
};
