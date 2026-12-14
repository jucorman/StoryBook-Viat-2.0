import type { HTMLAttributes, ReactNode } from 'react';
import styles from './Scrollbar.module.css';

export interface ScrollbarProps extends HTMLAttributes<HTMLDivElement> {
  /** Dirección del desplazamiento. */
  direccion?: 'vertical' | 'horizontal' | 'ambas';
  children: ReactNode;
}

/**
 * Contenedor con la barra de desplazamiento del DS: 6px, pulgar `icon/subtle` redondeado, sin flechas.
 * Usa el scroll nativo (accesible con teclado y lector de pantalla) y solo cambia su apariencia.
 * Figma: `Scrollbar / Vertical` y `Scrollbar / Horizontal` (1710:256054).
 */
export function Scrollbar({ direccion = 'vertical', className, children, ...rest }: ScrollbarProps) {
  return (
    <div className={[styles.scroll, className].filter(Boolean).join(' ')} data-direccion={direccion} tabIndex={0} {...rest}>
      {children}
    </div>
  );
}
