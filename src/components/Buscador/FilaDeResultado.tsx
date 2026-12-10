import type { HTMLAttributes, ReactNode } from 'react';
import { IndicadorDeEstado, type EstadoEquipo } from './IndicadorDeEstado';
import styles from './Buscador.module.css';

export interface Equipo {
  id: string;
  nombre: string;
  estado: EstadoEquipo;
  /** Calle donde está. Sin calle = «Sin posicionar». */
  calle?: string;
  /** Sector del Chip Nivel (Norte, Sur…). */
  sector?: string;
}

const estadoLabel: Record<EstadoEquipo, string> = {
  operativo: 'Operativo',
  estacionado: 'Estacionado',
  'fuera-de-servicio': 'Fuera de servicio',
  'sin-posicionar': 'Sin posicionar',
};

/** Pone en negrita las partes del nombre que coinciden con cada palabra buscada. */
export function resaltar(texto: string, consulta: string): ReactNode {
  const palabras = consulta.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!palabras.length) return texto;
  const marcas = new Array(texto.length).fill(false);
  const lower = texto.toLowerCase();
  for (const p of palabras) {
    // Prioriza coincidencias al inicio de una palabra del nombre.
    let i = lower.search(new RegExp(`(^|\\s)${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    if (i > 0 || (i === 0 && lower[0] === ' ')) i += 1;
    if (i < 0) i = lower.indexOf(p);
    if (i >= 0) for (let k = i; k < i + p.length; k++) marcas[k] = true;
  }
  const out: ReactNode[] = [];
  let buf = '';
  let on = marcas[0];
  marcas.forEach((m, i) => {
    if (m !== on) {
      out.push(on ? <b key={i}>{buf}</b> : buf);
      buf = '';
      on = m;
    }
    buf += texto[i];
  });
  out.push(on ? <b key="end">{buf}</b> : buf);
  return out;
}

export interface FilaDeResultadoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  equipo: Equipo;
  /** Texto buscado: sus coincidencias van en negrita. */
  consulta?: string;
  /** Resaltado por teclado (↑↓). */
  activo?: boolean;
  /** Fuerza el hover para documentación. */
  'data-state'?: 'hover';
}

/**
 * Fila del Buscador: indicador de estado + nombre (coincidencia en negrita) + calle y estado + sector.
 * Figma: `Fila de resultado` (794:278).
 */
export function FilaDeResultado({ equipo, consulta = '', activo, className, ...rest }: FilaDeResultadoProps) {
  const sinPosicion = equipo.estado === 'sin-posicionar' || !equipo.calle;
  return (
    <div
      role="option"
      aria-selected={activo || false}
      data-activo={activo || undefined}
      data-sin-posicion={sinPosicion || undefined}
      className={[styles.fila, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <IndicadorDeEstado estado={equipo.estado} />
      <span className={styles.filaTexto}>
        <span className={styles.filaNombre}>{resaltar(equipo.nombre, consulta)}</span>
        <span className={styles.filaDetalle}>
          {sinPosicion ? 'No está en el mapa' : `${equipo.calle} · ${estadoLabel[equipo.estado]}`}
        </span>
      </span>
      <span className={styles.filaSector}>{sinPosicion ? '—' : equipo.sector}</span>
    </div>
  );
}
