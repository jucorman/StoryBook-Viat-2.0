import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { GripVertical } from 'lucide-react';
import styles from './LeyendaDeEstados.module.css';

export type Esquina = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export interface LeyendaDeEstadosProps {
  fueraDeServicio: number;
  estacionados: number;
  operativos: number;
  /** Muestra la nota de cambios recientes bajo el divisor. */
  mostrarNota?: boolean;
  /** Texto de la nota. */
  nota?: string;
  /**
   * Activa el arrastre dentro del contenedor posicionado más cercano (el mapa).
   * Al soltar se ajusta a la esquina más cercana con 16px de margen.
   */
  arrastrable?: boolean;
  /** Esquina controlada (para recordar la posición por usuario). */
  esquina?: Esquina;
  defaultEsquina?: Esquina;
  onEsquinaChange?: (esquina: Esquina) => void;
  className?: string;
  /** Fuerza un estado visual para documentación. */
  'data-state'?: 'hover' | 'arrastrando';
}

const MARGEN = 16;

function posicion(esquina: Esquina): CSSProperties {
  const [v, h] = esquina.split('-') as ['top' | 'bottom', 'left' | 'right'];
  return { position: 'absolute', [v]: MARGEN, [h]: MARGEN };
}

/**
 * Leyenda flotante del mapa: conteo de equipos por estado, ordenado por urgencia.
 * Se arrastra desde el encabezado (asa ⠿) para no competir con el paneo del mapa;
 * con teclado, el asa mueve la leyenda entre esquinas con las flechas.
 * Figma: `Leyenda de estados` (1432:55).
 */
export function LeyendaDeEstados({
  fueraDeServicio,
  estacionados,
  operativos,
  mostrarNota = true,
  nota = 'Novedades < 2 h',
  arrastrable = false,
  esquina: esquinaProp,
  defaultEsquina = 'bottom-left',
  onEsquinaChange,
  className,
  'data-state': dataState,
}: LeyendaDeEstadosProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState(defaultEsquina);
  const esquina = esquinaProp ?? inner;
  const [drag, setDrag] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null);

  const mover = (next: Esquina) => {
    if (esquinaProp === undefined) setInner(next);
    if (next !== esquina) onEsquinaChange?.(next);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!arrastrable || !el || !parent || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrag({ x: el.offsetLeft, y: el.offsetTop, dx: e.clientX - el.offsetLeft, dy: e.clientY - el.offsetTop });
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!drag || !el || !parent) return;
    const x = Math.min(Math.max(0, e.clientX - drag.dx), parent.clientWidth - el.offsetWidth);
    const y = Math.min(Math.max(0, e.clientY - drag.dy), parent.clientHeight - el.offsetHeight);
    setDrag({ ...drag, x, y });
  };

  const onPointerUp = () => {
    const el = ref.current;
    const parent = el?.offsetParent as HTMLElement | null;
    if (!drag || !el || !parent) return;
    const cx = drag.x + el.offsetWidth / 2;
    const cy = drag.y + el.offsetHeight / 2;
    const v = cy < parent.clientHeight / 2 ? 'top' : 'bottom';
    const h = cx < parent.clientWidth / 2 ? 'left' : 'right';
    setDrag(null);
    mover(`${v}-${h}` as Esquina);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const [v, h] = esquina.split('-');
    const next: Record<string, string> = {
      ArrowUp: `top-${h}`,
      ArrowDown: `bottom-${h}`,
      ArrowLeft: `${v}-left`,
      ArrowRight: `${v}-right`,
    };
    if (!next[e.key]) return;
    e.preventDefault();
    mover(next[e.key] as Esquina);
  };

  const estilo: CSSProperties | undefined = !arrastrable
    ? undefined
    : drag
      ? { position: 'absolute', left: drag.x, top: drag.y }
      : posicion(esquina);

  const estado = dataState ?? (drag ? 'arrastrando' : undefined);

  return (
    <section
      ref={ref}
      aria-label="Estado de equipos"
      className={[styles.leyenda, className].filter(Boolean).join(' ')}
      data-state={estado}
      style={estilo}
    >
      <div
        className={[styles.header, arrastrable && styles.draggable].filter(Boolean).join(' ')}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setDrag(null)}
      >
        <h2 className={styles.title}>Estado de equipos</h2>
        {arrastrable ? (
          <button
            type="button"
            className={styles.grip}
            aria-label={`Mover leyenda (esquina actual: ${esquina.replace('-', ' ')}). Usa las flechas.`}
            aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight"
            onKeyDown={onKeyDown}
          >
            <GripVertical size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          </button>
        ) : (
          <span className={styles.grip} aria-hidden="true">
            <GripVertical size={16} strokeWidth={1.5} absoluteStrokeWidth />
          </span>
        )}
      </div>
      <dl className={styles.list}>
        <div className={`${styles.row} ${styles.urgente}`}>
          <span className={styles.dot} style={{ background: 'var(--color-marker-danger)' }} aria-hidden="true" />
          <dt>Fuera de servicio</dt>
          <dd>{fueraDeServicio}</dd>
        </div>
        <div className={styles.row}>
          <span className={styles.dot} style={{ background: 'var(--color-marker-parked)' }} aria-hidden="true" />
          <dt>Estacionados</dt>
          <dd>{estacionados}</dd>
        </div>
        <div className={styles.row}>
          <span className={styles.dot} style={{ background: 'var(--color-marker-success)' }} aria-hidden="true" />
          <dt>Operativos</dt>
          <dd>{operativos}</dd>
        </div>
      </dl>
      {mostrarNota && (
        <>
          <hr className={styles.divider} />
          <p className={styles.nota}>
            <span className={styles.notaDot} aria-hidden="true" />
            {nota}
          </p>
        </>
      )}
    </section>
  );
}

