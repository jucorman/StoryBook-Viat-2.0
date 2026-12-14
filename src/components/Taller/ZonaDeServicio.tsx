import { useState } from 'react';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import styles from './Taller.module.css';

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ');

export interface ZonaDeServicioProps {
  nombre: string;
  /** Estados de los equipos que hay en la zona. */
  equipos: { id: string; estado: EstadoEquipo }[];
  onClick?: () => void;
  onSoltar?: (datos: string) => void;
  /** Fuerza el estado Soltar (para documentación). */
  soltando?: boolean;
  /** Zona abierta (su lista está visible). */
  abierta?: boolean;
}

/**
 * Zona de servicio fuera de calle (Chancado, Trasvasije, Hundimiento, Ventilación, M3, Taller patio 40).
 * Mosaico 170×56 a escala del mapa: «Sin equipos» / «2 equipos · 1 F/S».
 * Figma: `Lugar · Zona de servicio` (2329:1566), página «Lugar del mapa · Taller».
 */
export function ZonaDeServicio({ nombre, equipos, onClick, onSoltar, soltando, abierta }: ZonaDeServicioProps) {
  const [sobre, setSobre] = useState(false);
  const nFS = equipos.filter((e) => e.estado === 'fuera-de-servicio').length;
  const activo = sobre || soltando;
  return (
    <button
      type="button"
      className={cx(styles.zona, activo && styles.soltar, abierta && styles.zonaAbierta)}
      aria-expanded={equipos.length ? !!abierta : undefined}
      onClick={onClick}
      onDragOver={onSoltar ? (e) => { e.preventDefault(); setSobre(true); } : undefined}
      onDragLeave={onSoltar ? () => setSobre(false) : undefined}
      onDrop={onSoltar ? (e) => { e.preventDefault(); setSobre(false); onSoltar(e.dataTransfer.getData('text/plain')); } : undefined}
    >
      <span className={styles.zonaNombre}>{nombre}</span>
      <span className={activo ? styles.soltarTexto : styles.zonaDetalle}>
        {activo ? 'Soltar aquí' : equipos.length === 0 ? 'Sin equipos' : (
          <>
            {equipos.length} {equipos.length === 1 ? 'equipo' : 'equipos'}
            {nFS > 0 && <> · <span className={styles.fs}>{nFS} F/S</span></>}
          </>
        )}
      </span>
    </button>
  );
}
