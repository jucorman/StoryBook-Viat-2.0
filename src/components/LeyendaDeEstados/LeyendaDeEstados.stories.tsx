import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { LeyendaDeEstados } from './LeyendaDeEstados';

const meta = {
  title: 'Moléculas/Leyenda de estados',
  component: LeyendaDeEstados,
  tags: ['autodocs'],
  args: { fueraDeServicio: 4, estacionados: 8, operativos: 33, mostrarNota: true },
  parameters: {
    docs: {
      description: {
        component: `
Leyenda flotante del mapa · Figma **Leyenda de estados** (1432:55).

- Ordenada por **urgencia**: Fuera de servicio primero y en rojo. Los puntos usan los mismos tokens que el marcador de equipo (\`color/marker/*\`).
- La nota marca los equipos con **cambios recientes** (< 2 h).
- Con \`arrastrable\`, se toma desde el **encabezado** (asa ⠿) para no competir con el paneo del mapa. Al soltar se ajusta a la **esquina más cercana** con 16px de margen. Guarda la posición por usuario con \`esquina\` + \`onEsquinaChange\`.
- **Teclado**: el asa es un botón; las flechas mueven la leyenda entre esquinas.
- **Hover**: borde + asa oscura · **Arrastrando**: sombra Popover.
        `,
      },
    },
  },
} satisfies Meta<typeof LeyendaDeEstados>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SinNota: Story = { name: 'Sin nota', args: { mostrarNota: false } };

export const SobreElMapa: Story = {
  name: 'Arrastrable sobre el mapa',
  args: { arrastrable: true, onEsquinaChange: fn() },
  render: (args) => (
    <div
      style={{
        position: 'relative',
        width: 720,
        height: 420,
        borderRadius: 12,
        background:
          'repeating-linear-gradient(45deg, var(--color-background-canvas) 0 18px, var(--color-background-surface) 18px 36px)',
      }}
    >
      <LeyendaDeEstados {...args} />
    </div>
  ),
};

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 32, padding: 24, alignItems: 'flex-start' }}>
      {([['Default', undefined], ['Hover', 'hover'], ['Arrastrando', 'arrastrando']] as const).map(([n, s]) => (
        <div key={n} style={{ display: 'grid', gap: 8 }}>
          <span className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>{n}</span>
          <LeyendaDeEstados fueraDeServicio={4} estacionados={8} operativos={33} data-state={s} />
        </div>
      ))}
    </div>
  ),
};
