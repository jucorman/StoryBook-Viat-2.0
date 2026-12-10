import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { ChevronRight, GripVertical } from 'lucide-react';
import { IconoEvento, tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import styles from './FilaDeEvento.module.css';

export interface FilaDeEventoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tipo: TipoEvento;
  /** Fuerza un estado visual para documentación. */
  'data-state'?: 'hover' | 'focus';
}

/**
 * Fila de la lista «Eventos» del menú de acciones. Toda la fila es el objetivo de clic: al activarla,
 * el evento queda listo para arrastrar a una calle. El ⠿ es solo una señal visual.
 * «Mantención de línea» abre el formulario de líneas en vez de arrastrarse.
 * Figma: `Fila de evento` (876:4361).
 */
export const FilaDeEvento = forwardRef<HTMLButtonElement, FilaDeEventoProps>(function FilaDeEvento(
  { tipo, className, ...rest },
  ref,
) {
  const { titulo, categoria } = tiposDeEvento[tipo];
  return (
    <button
      ref={ref}
      type="button"
      aria-label={tipo === 'mantencion-de-linea' ? `Registrar ${titulo.toLowerCase()}` : `Agregar ${titulo.toLowerCase()} al mapa`}
      className={[styles.fila, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={`${styles.icono} ${styles[categoria]}`}>
        <IconoEvento tipo={tipo} />
      </span>
      <span className={styles.nombre}>{titulo}</span>
      {tipo === 'mantencion-de-linea' ? (
        <ChevronRight className={styles.arrastre} size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
      ) : (
        <GripVertical className={styles.arrastre} size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
      )}
    </button>
  );
});
