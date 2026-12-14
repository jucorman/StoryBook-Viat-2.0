import type { Meta, StoryObj } from '@storybook/react';
import { AreaDeScroll, IndicadorDeLinea, Tirador } from './atomos';

const meta = { title: 'Átomos/Mapa', parameters: { docs: { description: { component: 'Átomos de apoyo del mapa: Tirador (1395:31), Line Status Indicator (235:11) y Scrollbar (1710:256054).' } } } } satisfies Meta;
export default meta;
type Story = StoryObj;

const rotulo = { fontSize: 12, color: 'var(--color-text-secundary)', fontFamily: 'var(--typography-family-body)' } as const;

export const Tiradores: Story = {
  name: 'Tirador',
  render: () => (
    <div style={{ display: 'flex', gap: 32 }}>
      {(['default', 'hover', 'focus', 'arrastrando'] as const).map((e) => (
        <div key={e} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}><Tirador estado={e} /><span style={rotulo}>{e}</span></div>
      ))}
    </div>
  ),
};

export const LineStatus: Story = {
  name: 'Line Status Indicator',
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <IndicadorDeLinea nombre="Línea 1" operativa />
      <IndicadorDeLinea nombre="Línea 1" operativa={false} />
    </div>
  ),
};

export const Scrollbar: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 32 }}>
      <AreaDeScroll aria-label="Lista con scroll vertical" style={{ height: 200, width: 220, border: '1px solid var(--color-border-default)', borderRadius: 8, padding: 12 }}>
        {Array.from({ length: 20 }, (_, i) => <p key={i} style={{ margin: '0 0 8px', fontSize: 14 }}>Dumper DP{String(i + 1).padStart(3, '0')}</p>)}
      </AreaDeScroll>
      <AreaDeScroll direccion="horizontal" aria-label="Fila con scroll horizontal" style={{ width: 300, border: '1px solid var(--color-border-default)', borderRadius: 8, padding: 12 }}>
        <div style={{ display: 'flex', gap: 8, width: 900 }}>{Array.from({ length: 12 }, (_, i) => <span key={i} style={{ fontSize: 14, whiteSpace: 'nowrap' }}>Calle {i + 1}</span>)}</div>
      </AreaDeScroll>
    </div>
  ),
};
