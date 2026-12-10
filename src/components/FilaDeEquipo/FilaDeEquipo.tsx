import { forwardRef, type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { GripVertical } from 'lucide-react';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { IconoEquipo, type TipoEquipo } from '../IconoEquipo/IconoEquipo';
import { Badge } from '../Badge/Badge';
import { Link } from '../Link/Link';
import styles from './FilaDeEquipo.module.css';

const nombreEstado: Record<EstadoEquipo, string> = {
  operativo: 'Operativo',
  estacionado: 'Estacionado',
  'fuera-de-servicio': 'Fuera de servicio',
  'sin-posicionar': 'Sin posicionar',
};

export interface FilaDeEquipoProps extends Omit<ButtonHTMLAttributes<HTMLDivElement>, 'type'> {
  nombre: string;
  tipo: TipoEquipo;
  estado: EstadoEquipo;
  /** Operador u otra línea secundaria, p. ej. «M. Rojas». */
  detalle?: ReactNode;
  /** Sector a la derecha, p. ej. «Norte». */
  sector?: string;
  /** Muestra el Badge con el estado bajo el nombre. */
  mostrarBadge?: boolean;
  /**
   * Arrastrable: grupo «Sin posicionar», con ícono de arrastre.
   * Lista: grupos con calle; sin arrastre por defecto.
   */
  fila?: 'arrastrable' | 'lista';
  /** Fila activa (seleccionada en el mapa). */
  activa?: boolean;
  /** Punto de notificación: número de novedades (últimas 2 h) o `'alerta'` si pasó a fuera de servicio. */
  notificacion?: number | 'alerta';
  /** Solo en Lista: enlace para reasignar el operador sin mover el equipo. */
  onCambiarOperador?: () => void;
  /** Fuerza un estado visual para documentación. */
  'data-state'?: 'hover';
}

/**
 * Fila de un equipo en el Panel Equipos. El punto da el estado y la forma da el tipo.
 * Toda la fila es el objetivo de clic; en Arrastrable también se arrastra al mapa.
 * Figma: `Fila de equipo` (1065:95).
 */
export const FilaDeEquipo = forwardRef<HTMLDivElement, FilaDeEquipoProps>(function FilaDeEquipo(
  { nombre, tipo, estado, detalle, sector, mostrarBadge, fila = 'lista', activa, notificacion, onCambiarOperador, className, ...rest },
  ref,
) {
  const arrastrable = fila === 'arrastrable';
  const etiqueta = `${nombre}, ${nombreEstado[estado]}${sector ? `, sector ${sector}` : ''}`;
  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label={etiqueta}
      aria-pressed={activa}
      draggable={arrastrable || undefined}
      className={[styles.fila, styles[fila], activa && styles.activa, className].filter(Boolean).join(' ')}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          e.currentTarget.click();
        }
      }}
      {...rest}
    >
      <IndicadorDeEstado estado={estado} size={12} />
      <IconoEquipo tipo={tipo} estado={estado === 'sin-posicionar' ? 'sin-posicionar' : estado} />
      <span className={styles.textos}>
        <span className={styles.nombre}>{nombre}</span>
        {mostrarBadge && <Badge status={estado}>{nombreEstado[estado]}</Badge>}
        {detalle && <span className={styles.detalle}>{detalle}</span>}
        {onCambiarOperador && fila === 'lista' && (
          <Link
            className={styles.cambiar}
            onClick={(e: MouseEvent) => {
              e.stopPropagation();
              onCambiarOperador();
            }}
          >
            Cambiar operador
          </Link>
        )}
      </span>
      {sector && <span className={styles.sector}>{sector}</span>}
      {(arrastrable || activa) && <GripVertical className={styles.arrastre} size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />}
      {notificacion !== undefined && (
        <span
          className={[styles.notificacion, notificacion === 'alerta' && styles.alerta].filter(Boolean).join(' ')}
          aria-label={notificacion === 'alerta' ? 'Alerta: pasó a fuera de servicio' : `${notificacion} novedades`}
          role="status"
        >
          {notificacion === 'alerta' ? '' : notificacion}
        </span>
      )}
    </div>
  );
});
