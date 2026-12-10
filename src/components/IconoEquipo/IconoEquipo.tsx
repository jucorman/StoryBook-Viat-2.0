import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';

export type TipoEquipo = 'dumper' | 'jumbo' | 'lhd';

const archivos = import.meta.glob<string>('../../assets/equipos/*.svg', { eager: true, import: 'default' });
const src = (tipo: TipoEquipo, estado: EstadoEquipo) => archivos[`../../assets/equipos/${tipo}-${estado}.svg`];

/** Tamaño natural (xs) de cada ilustración en Figma. */
const medidas: Record<TipoEquipo, [number, number]> = { dumper: [22, 19], jumbo: [21, 22], lhd: [23, 15] };

export const nombresDeEquipo: Record<TipoEquipo, string> = { dumper: 'Dumper', jumbo: 'Jumbo', lhd: 'LHD' };

export interface IconoEquipoProps {
  tipo: TipoEquipo;
  /** El color de la carrocería indica el estado. */
  estado?: EstadoEquipo;
  /** Alto en px; el ancho mantiene la proporción. Por defecto, el tamaño xs de Figma. */
  height?: number;
  /** Texto alternativo. Sin él, el ícono es decorativo. */
  alt?: string;
  className?: string;
}

/**
 * Ilustración 3D del equipo (Dumper, Jumbo, LHD) coloreada según su estado.
 * SVG exportados de Figma: `dumper-3d_xs`, `jumbo-3d_xs`, `lhd-3d_xs` (página Marker).
 */
export function IconoEquipo({ tipo, estado = 'sin-posicionar', height, alt, className }: IconoEquipoProps) {
  const [w, h] = medidas[tipo];
  const alto = height ?? h;
  return (
    <img
      src={src(tipo, estado)}
      width={Math.round((w / h) * alto)}
      height={alto}
      alt={alt ?? ''}
      aria-hidden={alt ? undefined : true}
      className={className}
      draggable={false}
    />
  );
}
