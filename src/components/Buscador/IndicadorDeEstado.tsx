import type { BadgeStatus } from '../Badge/Badge';

export type EstadoEquipo = Exclude<BadgeStatus, 'pendiente'>;

const color: Record<EstadoEquipo, string> = {
  operativo: 'var(--color-marker-success)',
  estacionado: 'var(--color-marker-parked)',
  'fuera-de-servicio': 'var(--color-marker-danger)',
  'sin-posicionar': 'var(--color-icon-disabled)',
};

/**
 * Estado de un equipo con color + símbolo (WCAG 1.4.1: no depende solo del color).
 * Operativo ✓, Estacionado ‖, Fuera de servicio ×, Sin posicionar círculo punteado.
 * Figma: `Indicador de estado` (829:278). Con símbolo desde 16px; en 12px (Fila de equipo)
 * es solo un punto de color, porque el estado ya se repite en el color del ícono de equipo.
 */
export function IndicadorDeEstado({ estado, size = 20 }: { estado: EstadoEquipo; size?: number }) {
  const glyph = 'var(--neutral-0)';
  if (size < 16) {
    return (
      <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" style={{ flexShrink: 0 }}>
        <circle cx="6" cy="6" r="4" fill={color[estado]} />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" style={{ flexShrink: 0 }}>
      {estado === 'sin-posicionar' ? (
        <circle cx="10" cy="10" r="7.5" fill="none" stroke={color[estado]} strokeWidth="1.5" strokeDasharray="2.4 2.2" />
      ) : (
        <circle cx="10" cy="10" r="8.5" fill={color[estado]} />
      )}
      {estado === 'operativo' && (
        <path d="M6.5 10.2l2.3 2.3 4.7-4.8" fill="none" stroke={glyph} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
      {estado === 'estacionado' && (
        <g fill={glyph}>
          <rect x="7.3" y="6.5" width="1.8" height="7" rx="0.6" />
          <rect x="10.9" y="6.5" width="1.8" height="7" rx="0.6" />
        </g>
      )}
      {estado === 'fuera-de-servicio' && (
        <path d="M7.4 7.4l5.2 5.2M12.6 7.4l-5.2 5.2" stroke={glyph} strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}
