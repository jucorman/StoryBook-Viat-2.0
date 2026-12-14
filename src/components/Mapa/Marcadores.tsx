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
  'sin-posicionar': 'pendiente',
};

export const prefijoEquipo: Record<TipoEquipo, string> = { dumper: 'DP', jumbo: 'JRS', lhd: 'LH' };

/* ───────────── Marcador de equipo (1178:264) ───────────── */

export type TamanoMarcador = 'normal' | 'grande' | 'muy-grande' | 'extra-grande';

export interface MarcadorDeEquipoProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  tipo: TipoEquipo;
  /** `sin-posicionar` = Pendiente (recién soltado, mientras se confirma el estado). */
  estado: EstadoEquipo;
  /** Número del equipo: «004». */
  numero: string;
  /** Chip = vista cercana con número; Círculo = vista media/lejana. */
  vista?: 'chip' | 'circulo';
  /** Sigue el tamaño de texto elegido en el Menú de perfil. */
  tamano?: TamanoMarcador;
  seleccionado?: boolean;
  /** Punto oscuro: cambió de estado hace menos de 2 h. */
  cambioReciente?: boolean;
}

/**
 * Marcador de equipo en el mapa (v2). Seleccionado = anillo naranja de marca. Fuera de servicio
 * suma borde rojo para no depender solo del color. Figma: `Marcador de equipo` (1178:264).
 */
export function MarcadorDeEquipo({
  tipo, estado, numero, vista = 'chip', tamano = 'normal', seleccionado, cambioReciente, className, ...rest
}: MarcadorDeEquipoProps) {
  const codigo = `${prefijoEquipo[tipo]} ${numero}`;
  return (
    <button
      type="button"
      className={cx(styles.marcador, vista === 'circulo' && styles.marcadorCirculo, className)}
      data-estado={estado}
      data-tamano={tamano}
      aria-pressed={seleccionado}
      aria-label={`${codigo}, ${nombreEstado[estado]}${cambioReciente ? ', cambio reciente' : ''}`}
      {...rest}
    >
      <span className={styles.marcadorEstado}>
        <IconoEquipo tipo={tipo} estado={estado} />
      </span>
      {vista === 'chip' && <span className={styles.marcadorCodigo}>{codigo}</span>}
      {cambioReciente && <span className={styles.cambioReciente} aria-hidden />}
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
 * Globo de color de la categoría (restricción, actividad, mantención) con el ícono del evento y punta.
 * Hover lo agranda; Seleccionado suma anillo y punta oscura. Figma: `Marcador de evento` (2149:315253).
 */
export function MarcadorDeEvento({ tipo, seleccionado, className, ...rest }: MarcadorDeEventoProps) {
  const { titulo, categoria } = tiposDeEvento[tipo];
  return (
    <button
      type="button"
      className={cx(styles.evento, className)}
      data-categoria={categoria}
      aria-pressed={seleccionado}
      aria-label={titulo}
      {...rest}
    >
      <span className={styles.eventoGlobo}><IconoEvento tipo={tipo} size={20} /></span>
      <span className={styles.eventoPunta} aria-hidden />
    </button>
  );
}
