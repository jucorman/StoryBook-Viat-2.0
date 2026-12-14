import { useEffect, useId, useRef, useState, type DragEvent } from 'react';
import { GripVertical, X } from 'lucide-react';
import { IconButton } from '../IconButton/IconButton';
import { IconoEquipo, type TipoEquipo } from '../IconoEquipo/IconoEquipo';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { Scrollbar } from '../Scrollbar/Scrollbar';
import { PuntoDeNotificacion } from '../Mapa/Marcadores';
import styles from './Taller.module.css';

const cx = (...c: (string | false | undefined | null)[]) => c.filter(Boolean).join(' ');

export interface EquipoEnTaller {
  id: string;
  tipo: TipoEquipo;
  estado: EstadoEquipo;
  /** «DP044». */
  codigo: string;
  /** Desde cuándo está en el taller: «hace 3 h». */
  desde?: string;
  /** Novedades de las últimas 2 h. */
  novedades?: number;
}

const grupos: { estado: EstadoEquipo; titulo: string }[] = [
  { estado: 'fuera-de-servicio', titulo: 'Fuera de servicio' },
  { estado: 'estacionado', titulo: 'Estacionados' },
  { estado: 'operativo', titulo: 'Operativos' },
  { estado: 'sin-posicionar', titulo: 'No posicionados' },
];

/** Manejo de «Soltar aquí» al arrastrar un equipo encima. */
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

export interface TallerProps {
  nombre: string;
  equipos: EquipoEnTaller[];
  defaultAbierto?: boolean;
  /** Se soltó un equipo encima (recibe el `text/plain` del arrastre). */
  onSoltar?: (datos: string) => void;
  /** Clic en un equipo: abre su ficha. */
  onSeleccionarEquipo?: (equipo: EquipoEnTaller) => void;
  /** Fuerza el estado «Cuando entra el marker» (para documentación). */
  soltando?: boolean;
  ancho?: number;
}

/**
 * Taller fuera de calle, dibujado a escala del mapa. Cerrado: nombre + «11 equipos · 1 F/S».
 * Al arrastrar un equipo encima: borde sólido y «Soltar aquí». Abierto: tarjeta con los equipos
 * agrupados por estado (Fuera de servicio primero), cada uno arrastrable al mapa.
 * Figma: `Taller` (2756:539471) en la página «Lugar del mapa · Taller».
 */
export function Taller({ nombre, equipos, defaultAbierto = false, onSoltar, onSeleccionarEquipo, soltando, ancho = 380 }: TallerProps) {
  const [abierto, setAbierto] = useState(defaultAbierto);
  const [sobre, soltarProps] = useSoltar(onSoltar);
  const tituloId = useId();
  const boton = useRef<HTMLButtonElement>(null);
  const nFS = equipos.filter((e) => e.estado === 'fuera-de-servicio').length;
  const activo = sobre || soltando;
  const resumen = (
    <>
      {equipos.length} {equipos.length === 1 ? 'equipo' : 'equipos'}
      {nFS > 0 && <> · <span className={styles.fs}>{nFS} F/S</span></>}
    </>
  );

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setAbierto(false); boton.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [abierto]);

  return (
    <div className={styles.raiz} style={{ width: ancho }}>
      <button
        ref={boton}
        type="button"
        className={cx(styles.taller, activo && styles.soltar)}
        aria-expanded={abierto}
        aria-haspopup="dialog"
        onClick={() => setAbierto(!abierto)}
        {...soltarProps}
      >
        <span className={styles.nombre}>{nombre}</span>
        {activo ? (
          <span className={styles.soltarTexto}>Soltar aquí</span>
        ) : abierto ? (
          <span className={styles.cantidad}>
            <span className={styles.burbuja}>{equipos.length}</span>
            {nFS > 0 && <span className={styles.fs}>{nFS} F/S</span>}
          </span>
        ) : (
          <span className={styles.detalle}>{resumen}</span>
        )}
      </button>

      {abierto && (
        <section className={styles.tarjeta} role="dialog" aria-labelledby={tituloId}>
          <header className={styles.encabezado}>
            <div>
              <h3 id={tituloId} className={styles.titulo}>{nombre}</h3>
              <p className={styles.resumen}>{resumen}</p>
            </div>
            <IconButton icon={X} label={`Cerrar ${nombre}`} onClick={() => { setAbierto(false); boton.current?.focus(); }} />
          </header>

          {grupos.map(({ estado, titulo }) => {
            const lista = equipos.filter((e) => e.estado === estado);
            if (!lista.length) return null;
            return (
              <section key={estado} className={cx(styles.seccion, estado === 'fuera-de-servicio' && styles.seccionFS)} aria-label={`${titulo} · ${lista.length}`}>
                <p className={styles.eyebrow}><IndicadorDeEstado estado={estado} size={12} />{titulo} · {lista.length}</p>
                <Scrollbar className={styles.lista} aria-label={`${titulo}: ${lista.length} equipos`}>
                  <ul className={styles.grilla}>
                    {lista.map((e) => (
                      <li key={e.id}>
                        <button
                          type="button"
                          className={styles.fila}
                          draggable
                          onDragStart={(ev) => ev.dataTransfer.setData('text/plain', e.id)}
                          onClick={() => onSeleccionarEquipo?.(e)}
                        >
                          <IndicadorDeEstado estado={e.estado} size={12} />
                          <IconoEquipo tipo={e.tipo} estado={e.estado} />
                          <span className={styles.textos}>
                            <span className={styles.codigo}>{e.codigo}</span>
                            {e.desde && <span className={styles.desde}>{e.desde}</span>}
                          </span>
                          {e.novedades ? <PuntoDeNotificacion valor={e.novedades} className={styles.novedades} /> : null}
                          <GripVertical size={16} strokeWidth={1.5} className={styles.grip} aria-hidden />
                        </button>
                      </li>
                    ))}
                  </ul>
                </Scrollbar>
              </section>
            );
          })}

          <p className={styles.ayuda}>Clic en un equipo: abre su ficha. Arrástralo al mapa para sacarlo del taller.</p>
        </section>
      )}
    </div>
  );
}
