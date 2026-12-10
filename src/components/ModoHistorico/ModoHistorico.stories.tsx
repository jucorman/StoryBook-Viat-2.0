import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { BandaModoHistorico, MarcoModoHistorico, SelectorDeMomento, type AtajoMomento } from './ModoHistorico';
import { Button } from '../Button/Button';

const atajos: AtajoMomento[] = [
  { id: 'inicio', etiqueta: 'Inicio del turno', cuando: 'hoy 08:00', valor: '2026-11-12T08:00' },
  { id: '2h', etiqueta: 'Hace 2 horas', cuando: 'hoy 12:32', valor: '2026-11-12T12:32' },
  { id: 'secuencia', etiqueta: 'Inicio de la secuencia 7×7', cuando: 'miér 11 nov 07:00', valor: '2026-11-11T07:00' },
];

const meta = {
  title: 'Organismos/Modo histórico',
  parameters: { docs: { description: { component: 'Ver el mapa en un momento anterior. El Selector de momento se abre desde «Ver el mapa a otra hora» (Panel Historial); la banda y el borde inverso marcan que el mapa está en solo lectura. Figma: `Modo histórico` (1536:10).' } } },
} satisfies Meta;
export default meta;
type Story = StoryObj;

export const Banda: Story = { render: () => <BandaModoHistorico momento="jue 12 nov · 14:00" onVolver={fn()} /> };

export const Selector: Story = {
  name: 'Selector de momento',
  render: () => <SelectorDeMomento atajos={atajos} defaultValor="2026-11-12T14:00" min="2026-11-11T07:00" max="2026-11-12T14:32" onVer={fn()} onCancelar={fn()} />,
};

const formatear = (v: string) => {
  const d = new Date(v);
  const dia = d.toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, '').replace(',', '');
  return `${dia} · ${v.slice(11, 16)}`;
};

export const Flujo: Story = {
  name: 'Flujo completo',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [abierto, setAbierto] = useState(false);
    const [momento, setMomento] = useState<string | null>(null);
    return (
      <div style={{ height: 560, position: 'relative' }}>
        <MarcoModoHistorico activo={!!momento} banda={momento && <BandaModoHistorico momento={formatear(momento)} onVolver={() => setMomento(null)} />}>
          <div style={{ height: '100%', background: 'var(--color-background-canvas)', display: 'grid', placeItems: 'center', color: 'var(--color-text-secundary)' }}>
            {momento ? 'Mapa · solo lectura' : <Button variant="secondary" onClick={() => setAbierto(true)}>Ver el mapa a otra hora</Button>}
          </div>
        </MarcoModoHistorico>
        {abierto && (
          <div style={{ position: 'absolute', top: 80, left: 'calc(50% - 160px)' }}>
            <SelectorDeMomento atajos={atajos} defaultValor="2026-11-12T14:00" min="2026-11-11T07:00" max="2026-11-12T14:32" onCancelar={() => setAbierto(false)} onVer={(v) => { setMomento(v); setAbierto(false); }} />
          </div>
        )}
      </div>
    );
  },
};
