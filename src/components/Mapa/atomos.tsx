import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge/Badge';
import styles from './Mapa.module.css';

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ');

/* ───────────── Tirador (1395:31) ───────────── */

export type EstadoTirador = 'default' | 'hover' | 'focus' | 'arrastrando';

export interface TiradorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Fuerza un estado visual (para documentación). En uso real, hover/focus los da el navegador. */
  estado?: EstadoTirador;
}

/**
 * Tirador de rango (riel de zanjas). Área de 24×24 con el centro como ancla; el círculo crece en
 * Hover (16) y Arrastrando (18 + halo). Focus muestra anillo de foco.
 * Figma: `Tirador` (1395:31). El Riel de zanjas usa esta misma apariencia.
 */
export function Tirador({ estado = 'default', className, ...rest }: TiradorProps) {
  return <span className={cx(styles.tirador, className)} data-estado={estado} {...rest} />;
}

/* ───────────── Line Status Indicator (235:11) ───────────── */

export interface IndicadorDeLineaProps {
  nombre: string;
  /** Verde = operativa; Rojo = fuera de servicio. */
  operativa: boolean;
  /** Texto del chip; por defecto «Operativo» / «Fuera de servicio». */
  estado?: string;
}

/** Línea de transporte con barra de color y chip de estado. Figma: `Line Status Indicator` (235:11). */
export function IndicadorDeLinea({ nombre, operativa, estado }: IndicadorDeLineaProps) {
  return (
    <span className={styles.linea}>
      <span className={styles.lineaBarra} data-operativa={operativa} aria-hidden />
      <span className={styles.lineaNombre}>{nombre}</span>
      <Badge status={operativa ? 'operativo' : 'fuera-de-servicio'}>{estado}</Badge>
    </span>
  );
}

/* ───────────── Scrollbar (1710:256054) ───────────── */

export interface AreaDeScrollProps extends HTMLAttributes<HTMLDivElement> {
  /** Dirección del desplazamiento. */
  direccion?: 'vertical' | 'horizontal' | 'ambas';
  children: ReactNode;
  style?: CSSProperties;
}

/**
 * Contenedor con la barra de desplazamiento del DS: 6px, pulgar `neutral` redondeado, sin flechas.
 * Usa el scroll nativo (accesible con teclado y lector de pantalla) y solo cambia su apariencia.
 * Figma: `Scrollbar / Vertical` y `Scrollbar / Horizontal` (1710:256054).
 */
export function AreaDeScroll({ direccion = 'vertical', className, children, ...rest }: AreaDeScrollProps) {
  return (
    <div className={cx(styles.scroll, className)} data-direccion={direccion} tabIndex={0} {...rest}>
      {children}
    </div>
  );
}
