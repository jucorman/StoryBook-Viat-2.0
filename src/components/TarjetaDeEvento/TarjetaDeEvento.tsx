import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { IconoEvento, tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import styles from './TarjetaDeEvento.module.css';

/** Nombre corto del tipo para el título de la tarjeta. */
const nombreCorto: Record<TipoEvento, string> = {
  'reduccion-secundaria': 'Reducción',
  'bloqueo-por-trabajos': 'Bloqueo',
  'inspeccion-de-seguridad': 'Inspección',
  'toma-de-muestra': 'Toma de muestra',
  caminata: 'Caminata',
  acopio: 'Acopio',
  'mantencion-de-linea': 'Mantención',
};

export interface TarjetaDeEventoProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tipo: TipoEvento;
  /** Ubicación, p. ej. «Calle 7». */
  ubicacion: string;
  /** Motivo y horario, p. ej. «Motivo del evento\nDesde 06:10». Respeta saltos de línea. */
  detalle?: ReactNode;
  /** Dato corto a la derecha en mono, p. ej. el nivel «N41». */
  dato?: string;
  /** Fuerza un estado visual para documentación. */
  'data-state'?: 'hover' | 'focus';
}

/**
 * Evento en curso (no arrastrable). La barra de color indica el impacto: restricción, mantención o actividad.
 * Toda la tarjeta abre el evento para editarlo o ubicarlo en el mapa.
 * Figma: `Tarjeta de evento` (1235:465).
 */
export const TarjetaDeEvento = forwardRef<HTMLButtonElement, TarjetaDeEventoProps>(function TarjetaDeEvento(
  { tipo, ubicacion, detalle, dato, className, ...rest },
  ref,
) {
  const { categoria } = tiposDeEvento[tipo];
  return (
    <button ref={ref} type="button" className={[styles.tarjeta, styles[categoria], className].filter(Boolean).join(' ')} {...rest}>
      <span className={styles.textos}>
        <span className={styles.titulo}>
          <span className={styles.icono}>
            <IconoEvento tipo={tipo} size={16} />
          </span>
          {nombreCorto[tipo]} · {ubicacion}
        </span>
        {detalle && <span className={styles.detalle}>{detalle}</span>}
      </span>
      {dato && <span className={styles.dato}>{dato}</span>}
      <ChevronRight className={styles.abrir} size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
    </button>
  );
});
