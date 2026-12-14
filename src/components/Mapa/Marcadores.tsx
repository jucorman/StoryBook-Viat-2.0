import type { ButtonHTMLAttributes } from 'react';
import { IconoEquipo, type TipoEquipo } from '../IconoEquipo/IconoEquipo';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { IconoEvento, tiposDeEvento, type TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import styles from './Mapa.module.css';

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ');

const nombreEstado: Record<EstadoEquipo, string> = {
  operativo: 'operativo',
  estacionado: 'estacionado',
  'fuera-de-servicio': 'fuera de servicio',
  'sin-posicionar': 'no posicionado',
};

export const prefijoEquipo: Record<TipoEquipo, string> = { dumper: 'DP', jumbo: 'JRS', lhd: 'LHD' };

/* ───────────── Punto de notificación (2285:65169) ───────────── */

export interface PuntoDeNotificacionProps {
  /** Número de novedades (últimas 2 h) o `'alerta'` si pasó a fuera de servicio. */
  valor: number | 'alerta';
  /** Alerta con pulso (por defecto, sí). Se desactiva con `prefers-reduced-motion`. */
  pulso?: boolean;
  className?: string;
}

/**
 * Normal (oscuro) = novedades en las últimas 2 h; Alerta (rojo, pulsa) = pasó a fuera de servicio.
 * Figma: `Punto de notificación` (2285:65169).
 */
export function PuntoDeNotificacion({ valor, pulso = true, className }: PuntoDeNotificacionProps) {
  const alerta = valor === 'alerta';
  return (
    <span className={cx(styles.punto, alerta && styles.puntoAlerta, alerta && pulso && styles.puntoPulso, className)} aria-hidden>
      {alerta ? null : valor}
    </span>
  );
}

/* ───────────── Marcador de equipo (2554:385606 · Market_equipos) ───────────── */

export interface MarcadorDeEquipoProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  tipo: TipoEquipo;
  /** `sin-posicionar` = No posicionado. */
  estado: EstadoEquipo;
  /** Código bajo el marcador: «DP004». */
  codigo?: string;
  /** Punto de notificación: novedades de las últimas 2 h o `'alerta'` (pasó a fuera de servicio). */
  notificacion?: number | 'alerta';
}

/**
 * Marcador de equipo en el mapa: círculo de 56px con el ícono 3D sobre el color del estado, código
 * debajo y punta que marca la ubicación exacta. Fuera de servicio suma borde y punta rojos para no
 * depender solo del color. Figma: `Market_equipos` (2554:385606), frame `Marcador` (2554:52163).
 */
export function MarcadorDeEquipo({ tipo, estado, codigo, notificacion, className, ...rest }: MarcadorDeEquipoProps) {
  const texto = codigo ?? prefijoEquipo[tipo];
  const aviso = notificacion === 'alerta' ? ', pasó a fuera de servicio' : notificacion ? `, ${notificacion} novedades` : '';
  return (
    <button
      type="button"
      className={cx(styles.marcador, className)}
      data-estado={estado}
      aria-label={`${texto}, ${nombreEstado[estado]}${aviso}`}
      {...rest}
    >
      <span className={styles.marcadorCirculo}>
        <span className={styles.marcadorEstado}>
          <IconoEquipo tipo={tipo} estado={estado} height={27} />
        </span>
        {notificacion !== undefined && <PuntoDeNotificacion valor={notificacion} className={styles.marcadorPunto} />}
      </span>
      {codigo && <span className={styles.marcadorCodigo}>{codigo}</span>}
      <span className={styles.marcadorPunta} aria-hidden />
    </button>
  );
}

/* ───────────── Grupo de marcadores (1182:57194) ───────────── */

export interface GrupoDeMarcadoresProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  total: number;
  /** Punto rojo si contiene algún equipo Fuera de servicio. */
  contieneFS?: boolean;
  /** 36 (default) o 28 (vista lejana). */
  tamano?: 36 | 28;
}

/** Agrupa marcadores que se superponen. Clic = acercar al grupo. Figma: `Grupo de marcadores` (1182:57194). */
export function GrupoDeMarcadores({ total, contieneFS, tamano = 36, className, ...rest }: GrupoDeMarcadoresProps) {
  return (
    <button
      type="button"
      className={cx(styles.grupo, className)}
      style={{ width: tamano, height: tamano }}
      aria-label={`${total} equipos${contieneFS ? ', incluye fuera de servicio' : ''}. Acercar`}
      {...rest}
    >
      {total}
      {contieneFS && <span className={styles.grupoAlerta} aria-hidden />}
    </button>
  );
}

/* ───────────── Marcador de evento (2149:315253) ───────────── */

export interface MarcadorDeEventoProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  tipo: TipoEvento;
  seleccionado?: boolean;
}

/**
 * Globo con el color de la categoría (restricción, actividad, mantención), el ícono del evento y punta.
 * Hover lo agranda; Seleccionado suma anillo y punta oscura. Figma: `Marcador de evento` (2149:315253).
 */
export function MarcadorDeEvento({ tipo, seleccionado, className, ...rest }: MarcadorDeEventoProps) {
  const { titulo, categoria } = tiposDeEvento[tipo];
  return (
    <button type="button" className={cx(styles.evento, className)} data-categoria={categoria} aria-pressed={seleccionado} aria-label={titulo} {...rest}>
      <span className={styles.eventoGlobo}><IconoEvento tipo={tipo} size={20} /></span>
      <span className={styles.eventoPunta} aria-hidden />
    </button>
  );
}
