import type { ReactNode } from 'react';
import { Ban, FlaskConical, Footprints, HardHat, Mountain, Wrench, X, type LucideIcon } from 'lucide-react';
import { IconButton } from '../IconButton/IconButton';
import dinamita from '../../assets/icons/dinamita.svg';
import styles from './EncabezadoDeEvento.module.css';

export type TipoEvento =
  | 'reduccion-secundaria'
  | 'bloqueo-por-trabajos'
  | 'inspeccion-de-seguridad'
  | 'toma-de-muestra'
  | 'caminata'
  | 'acopio'
  | 'mantencion-de-linea';

export type CategoriaEvento = 'restriction' | 'activity' | 'maintenance';
type Categoria = CategoriaEvento;

/** Ícono propio «dinamita» (Lucide no tiene uno). Usa el SVG de Figma como máscara para heredar el color. */
function Dinamita({ size = 20 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        flexShrink: 0,
        width: size,
        height: size,
        backgroundColor: 'currentColor',
        mask: `url("${dinamita}") center / contain no-repeat`,
        WebkitMask: `url("${dinamita}") center / contain no-repeat`,
      }}
    />
  );
}

export const tiposDeEvento: Record<TipoEvento, { titulo: string; categoria: Categoria; icono: LucideIcon | typeof Dinamita }> = {
  'reduccion-secundaria': { titulo: 'Reducción secundaria', categoria: 'restriction', icono: Dinamita },
  'bloqueo-por-trabajos': { titulo: 'Bloqueo por trabajos', categoria: 'restriction', icono: Ban },
  'inspeccion-de-seguridad': { titulo: 'Inspección de seguridad', categoria: 'activity', icono: HardHat },
  'toma-de-muestra': { titulo: 'Toma de muestra', categoria: 'activity', icono: FlaskConical },
  caminata: { titulo: 'Caminata', categoria: 'activity', icono: Footprints },
  acopio: { titulo: 'Acopio', categoria: 'activity', icono: Mountain },
  'mantencion-de-linea': { titulo: 'Mantención de línea', categoria: 'maintenance', icono: Wrench },
};

/** Ícono del tipo de evento (Lucide o el glifo propio «dinamita»). Hereda `currentColor`. */
export function IconoEvento({ tipo, size = 20 }: { tipo: TipoEvento; size?: number }) {
  const Icono = tiposDeEvento[tipo].icono;
  return Icono === Dinamita ? <Dinamita size={size} /> : <Icono size={size} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />;
}

export interface EncabezadoDeEventoProps {
  tipo: TipoEvento;
  /** Ubicación, p. ej. «Calle 7 · N41». */
  subtitulo: ReactNode;
  /** Muestra la ✕ y la llama al cerrar. */
  onClose?: () => void;
  /** id del título, para `aria-labelledby` del popover o modal. */
  tituloId?: string;
  className?: string;
}

/**
 * Encabezado de popovers y modales de eventos: ícono en círculo con el color de su categoría
 * (restricción, actividad o mantención), tipo de evento como título y ubicación como subtítulo.
 * Figma: `Encabezado de evento` (1396:238).
 */
export function EncabezadoDeEvento({ tipo, subtitulo, onClose, tituloId, className }: EncabezadoDeEventoProps) {
  const { titulo, categoria } = tiposDeEvento[tipo];
  return (
    <div className={[styles.encabezado, className].filter(Boolean).join(' ')}>
      <span className={`${styles.icono} ${styles[categoria]}`}>
        <IconoEvento tipo={tipo} />
      </span>
      <div className={styles.titulos}>
        <p id={tituloId} className={styles.titulo}>{titulo}</p>
        <p className={styles.subtitulo}>{subtitulo}</p>
      </div>
      {onClose && <IconButton icon={X} label="Cerrar" onClick={onClose} />}
    </div>
  );
}
