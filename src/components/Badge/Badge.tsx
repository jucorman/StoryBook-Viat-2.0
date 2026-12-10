import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeStatus = 'operativo' | 'estacionado' | 'fuera-de-servicio' | 'sin-posicionar' | 'pendiente';

const defaultLabels: Record<BadgeStatus, string> = {
  operativo: 'Operativo',
  estacionado: 'Estacionado',
  'fuera-de-servicio': 'Fuera de servicio',
  'sin-posicionar': 'Sin posicionar',
  pendiente: 'Pendiente',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Estado del equipo/recurso. */
  status?: BadgeStatus;
  /** Texto del chip. Por defecto, el nombre del estado. */
  children?: ReactNode;
}

/**
 * Chip de estado de equipo/recurso: Operativo (verde), Estacionado (ámbar),
 * Fuera de servicio (rojo), Sin posicionar y Pendiente (neutros).
 * Figma: `Badge` (25:48).
 */
export function Badge({ status = 'operativo', children, className, ...rest }: BadgeProps) {
  return (
    <span className={[styles.badge, styles[status], className].filter(Boolean).join(' ')} {...rest}>
      <span className={styles.dot} aria-hidden="true" />
      {children ?? defaultLabels[status]}
    </span>
  );
}
