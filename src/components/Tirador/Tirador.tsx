import type { HTMLAttributes } from 'react';
import styles from './Tirador.module.css';

export type EstadoTirador = 'default' | 'hover' | 'focus' | 'arrastrando';

export interface TiradorProps extends HTMLAttributes<HTMLSpanElement> {
  /** Fuerza un estado visual (para documentación). En uso real, hover/focus los da el navegador. */
  estado?: EstadoTirador;
}

/**
 * Tirador de rango (riel de zanjas). Área de 24×24 con el centro como ancla; el círculo crece en
 * Hover (16) y Arrastrando (18 + halo). Focus muestra anillo de foco. Figma: `Tirador` (1395:31).
 */
export function Tirador({ estado = 'default', className, ...rest }: TiradorProps) {
  return <span className={[styles.tirador, className].filter(Boolean).join(' ')} data-estado={estado} {...rest} />;
}
