import { useId, useState, type DragEvent } from 'react';
import { MarcadorDeEquipo } from './Marcadores';
import type { TipoEquipo } from '../IconoEquipo/IconoEquipo';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import styles from './Mapa.module.css';

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ');

export interface EquipoEnLugar {
  id: string;
  tipo: TipoEquipo;
  estado: EstadoEquipo;
  numero: string;
}

/** Manejo común de «Soltar aquí» al arrastrar un equipo encima. */
function useSoltar(onSoltar?: (datos: string) => void) {
  const [sobre, setSobre] = useState(false);
  const props = onSoltar
    ? {
        onDragOver: (e: DragEvent) => { e.preventDefault(); setSobre(true); },
        onDragLeave: () => setSobre(false),
        onDrop: (e: DragEvent) => { e.preventDefault(); setSobre(false); onSoltar(e.dataTransfer.getData('text/plain')); },
      }
    : {};
  return [sobre, props] as const;
}

const ordenFS = (a: EquipoEnLugar, b: EquipoEnLugar) =>
  Number(b.estado === 'fuera-de-servicio') - Number(a.estado === 'fuera-de-servicio');

/* ───────────── Lugar · Taller (2323:1699) ───────────── */

export interface LugarTallerProps {
  nombre: string;
  equipos: EquipoEnLugar[];
  defaultAbierto?: boolean;
  /** Se arrastró un equipo encima y se soltó (recibe el `text/plain` del arrastre). */
  onSoltar?: (datos: string) => void;
  onSeleccionarEquipo?: (equipo: EquipoEnLugar) => void;
  /** Fuerza el estado Soltar (para documentación). */
  soltando?: boolean;
  ancho?: number;
}

/**
 * Lugar fuera de calle (Taller, Taller de superficie). Cerrado = conteo + alerta F/S;
 * Abierto = un chip por equipo (sin punta ni sombra, F/S primero). Se dibuja a escala del mapa.
 * Figma: `Lugar · Taller` (2323:1699).
 */
export function LugarTaller({ nombre, equipos, defaultAbierto = false, onSoltar, onSeleccionarEquipo, soltando, ancho = 380 }: LugarTallerProps) {
  const [abierto, setAbierto] = useState(defaultAbierto);
  const [sobre, soltarProps] = useSoltar(onSoltar);
  const id = useId();
  const fs = equipos.some((e) => e.estado === 'fuera-de-servicio');
  const activo = sobre || soltando;
  return (
    <section className={cx(styles.lugar, activo && styles.soltar)} style={{ width: ancho }} aria-label={nombre} {...soltarProps}>
      <div className={styles.lugarEncabezado}>
        <span className={styles.lugarNombre}>{nombre}</span>
        {equipos.length > 0 && (
          <span className={styles.conteo} aria-label={`${equipos.length} equipos${fs ? ', incluye fuera de servicio' : ''}`}>
            {equipos.length}
            {fs && <span className={styles.grupoAlerta} aria-hidden />}
          </span>
        )}
        <span className={styles.espacio} />
        {activo ? (
          <span className={styles.accion}>Soltar aquí</span>
        ) : equipos.length > 0 ? (
          <button type="button" className={styles.accionBoton} aria-expanded={abierto} aria-controls={id} onClick={() => setAbierto(!abierto)}>
            {abierto ? 'Ocultar' : 'Ver equipos'}
          </button>
        ) : null}
      </div>
      {abierto && (
        <ul id={id} className={styles.lugarEquipos}>
          {[...equipos].sort(ordenFS).map((e) => (
            <li key={e.id}>
              <MarcadorDeEquipo
                tipo={e.tipo}
                estado={e.estado}
                numero={e.numero}
                className={styles.chipPlano}
                draggable
                onDragStart={(ev) => ev.dataTransfer.setData('text/plain', e.id)}
                onClick={() => onSeleccionarEquipo?.(e)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/* ───────────── Lugar · Zona de servicio (2329:1566) ───────────── */

export interface LugarZonaProps {
  nombre: string;
  equipos: EquipoEnLugar[];
  onClick?: () => void;
  onSoltar?: (datos: string) => void;
  soltando?: boolean;
  /** Zona abierta (su lista está visible). */
  abierta?: boolean;
}

/**
 * Zona de servicio fuera de calle (Chancado, Trasvasije, Hundimiento…). Mosaico 170×56.
 * «Sin equipos» / «N equipos · 1 F/S». Figma: `Lugar · Zona de servicio` (2329:1566).
 */
export function LugarZona({ nombre, equipos, onClick, onSoltar, soltando, abierta }: LugarZonaProps) {
  const [sobre, soltarProps] = useSoltar(onSoltar);
  const nFS = equipos.filter((e) => e.estado === 'fuera-de-servicio').length;
  const activo = sobre || soltando;
  return (
    <button
      type="button"
      className={cx(styles.zona, activo && styles.soltar, abierta && styles.zonaAbierta)}
      aria-expanded={equipos.length ? abierta : undefined}
      onClick={onClick}
      {...soltarProps}
    >
      <span className={styles.zonaNombre}>{nombre}</span>
      <span className={activo ? styles.accion : styles.zonaDetalle}>
        {activo ? 'Soltar aquí' : equipos.length === 0 ? 'Sin equipos' : (
          <>
            {equipos.length} {equipos.length === 1 ? 'equipo' : 'equipos'}
            {nFS > 0 && <> · <span className={styles.zonaFS}>{nFS} F/S</span></>}
          </>
        )}
      </span>
    </button>
  );
}
