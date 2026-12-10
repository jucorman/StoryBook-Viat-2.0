import type { ReactNode } from 'react';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { IconoEvento, tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import styles from './FilaDeActividad.module.css';

export interface FilaDeActividadProps {
  /** Cambio de estado: muestra el Indicador de estado. */
  estado?: EstadoEquipo;
  /** Evento: muestra el ícono del tipo con el color de su categoría (tiene prioridad sobre `estado`). */
  evento?: TipoEvento;
  /** Qué pasó, p. ej. «Jumbo 09 quedó Estacionado». */
  texto: ReactNode;
  /** Dónde y quién, p. ej. «Calle 14 · por J. Soto». */
  detalle?: ReactNode;
  /** Hora en formato HH:MM. */
  hora: string;
  /** Si se pasa, la fila es un botón (p. ej. en Historial, centra el mapa en el equipo o evento). */
  onClick?: () => void;
  /** Nombre accesible del botón, p. ej. «Ver Jumbo 09 en el mapa». */
  'aria-label'?: string;
  className?: string;
}

/**
 * Una línea de «Actividad del turno». Un cambio de estado usa el Indicador de estado;
 * un evento usa el ícono de su tipo con el color de su categoría. Hora a la derecha en mono.
 * Figma: `Fila de actividad` (1447:28).
 */
export function FilaDeActividad({ estado, evento, texto, detalle, hora, onClick, className, ...rest }: FilaDeActividadProps) {
  const contenido = (
    <>
      <span className={`${styles.icono} ${evento ? styles[tiposDeEvento[evento].categoria] : ''}`}>
        {evento ? <IconoEvento tipo={evento} size={16} /> : <IndicadorDeEstado estado={estado ?? 'sin-posicionar'} size={12} />}
      </span>
      <span className={styles.textos}>
        <span className={styles.texto}>{texto}</span>
        {detalle && <span className={styles.detalle}>{detalle}</span>}
      </span>
      <time className={styles.hora}>{hora}</time>
    </>
  );
  const clases = [styles.fila, className].filter(Boolean).join(' ');
  if (!onClick) return <li className={clases}>{contenido}</li>;
  return (
    <li className={styles.item}>
      <button type="button" className={`${clases} ${styles.boton}`} onClick={onClick} aria-label={rest['aria-label']}>
        {contenido}
      </button>
    </li>
  );
}
