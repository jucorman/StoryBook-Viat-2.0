import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import styles from './PopoverElegirEstado.module.css';

export interface OpcionDeEstadoProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  estado: EstadoEquipo;
  accion: ReactNode;
  ayuda: ReactNode;
  /** Opción recomendada (p. ej. «Mantener Operativo»): fondo destacado. */
  destacada?: boolean;
  /** Fuerza un estado visual para documentación. */
  'data-state'?: 'hover' | 'focus';
}

/**
 * Fila completa clicable: indicador de estado + acción + ayuda + flecha.
 * Figma: `Opción de estado` (1607:38).
 */
export const OpcionDeEstado = forwardRef<HTMLButtonElement, OpcionDeEstadoProps>(function OpcionDeEstado(
  { estado, accion, ayuda, destacada, className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      role="menuitem"
      className={[styles.opcion, destacada && styles.destacada, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <IndicadorDeEstado estado={estado} />
      <span className={styles.textos}>
        <span className={styles.accion}>{accion}</span>
        <span className={styles.ayudaOpcion}>{ayuda}</span>
      </span>
      <ChevronRight className={styles.flecha} size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
    </button>
  );
});
