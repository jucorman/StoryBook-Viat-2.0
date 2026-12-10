import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import styles from './Popover.module.css';

export type PopoverPunta = 'top' | 'bottom' | 'left' | 'right';

export interface PopoverProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * `info`: globo informativo compacto (220px, fondo raised). Figma: `Popover` (226:4).
   * `panel`: contenedor de los popovers de acción (Tramo, Acopio, Elegir estado…).
   */
  variante?: 'info' | 'panel';
  /** Lado donde va la punta que señala al elemento de origen. Sin valor, no hay punta. */
  punta?: PopoverPunta;
  /** Posición de la punta a lo largo de su lado, en px desde el inicio. Por defecto, centrada. */
  puntaOffset?: number;
  /** Título (solo `info`). */
  titulo?: ReactNode;
  children?: ReactNode;
}

/**
 * Superficie flotante con sombra Popover y punta opcional hacia el elemento de origen.
 * Es solo la superficie: el posicionamiento sobre el mapa o el anclaje lo resuelve quien lo usa.
 * Figma: `Popover` (226:4).
 */
export const Popover = forwardRef<HTMLDivElement, PopoverProps>(function Popover(
  { variante = 'info', punta, puntaOffset, titulo, children, className, style, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={[styles.popover, styles[variante], className].filter(Boolean).join(' ')}
      style={{ ...(puntaOffset !== undefined ? { ['--punta-offset' as string]: `${puntaOffset}px` } : null), ...style }}
      {...rest}
    >
      {punta && <span className={`${styles.punta} ${styles[`punta-${punta}`]}`} aria-hidden="true" />}
      {titulo && <p className={styles.titulo}>{titulo}</p>}
      {variante === 'info' && typeof children === 'string' ? <p className={styles.texto}>{children}</p> : children}
    </div>
  );
});
