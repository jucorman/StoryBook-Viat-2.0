import type { HTMLAttributes, ReactNode } from 'react';
import { OctagonAlert, TriangleAlert } from 'lucide-react';
import styles from './Aviso.module.css';

export type AvisoTipo = 'error' | 'advertencia';

export interface AvisoProps extends HTMLAttributes<HTMLDivElement> {
  /** Error: no se pudo completar. Advertencia: posible conflicto. */
  tipo?: AvisoTipo;
  children: ReactNode;
}

/**
 * Mensaje en línea dentro de un panel o modal. No reemplaza el error de un campo
 * (usa `error` en Text Input / Select para eso).
 * Error usa `role="alert"` y Advertencia `role="status"`.
 * Figma: `Aviso` (1001:2088).
 */
export function Aviso({ tipo = 'error', children, className, ...rest }: AvisoProps) {
  const Glyph = tipo === 'error' ? OctagonAlert : TriangleAlert;
  return (
    <div
      role={tipo === 'error' ? 'alert' : 'status'}
      className={[styles.aviso, styles[tipo], className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Glyph className={styles.icon} size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
      <p className={styles.message}>{children}</p>
    </div>
  );
}
