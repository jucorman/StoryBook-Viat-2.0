import { useEffect, useId, useRef, useState } from 'react';
import { Layers, Minus, Plus, X } from 'lucide-react';
import { Toggle } from '../Toggle/Toggle';
import { Link } from '../Link/Link';
import { IconButton } from '../IconButton/IconButton';
import parts from '../Popover/popoverParts.module.css';
import styles from './ControlDeCapas.module.css';

export interface Capa {
  id: string;
  label: string;
  /** Valor por defecto (el que vuelve con «Restablecer capas»). */
  activa: boolean;
}

export interface GrupoDeCapas {
  titulo: string;
  capas: Capa[];
}

export interface ControlDeCapasProps {
  grupos: GrupoDeCapas[];
  /** Estado visible controlado: id → activa. */
  value?: Record<string, boolean>;
  onChange?: (value: Record<string, boolean>) => void;
  defaultOpen?: boolean;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  className?: string;
}

const porDefecto = (grupos: GrupoDeCapas[]) =>
  Object.fromEntries(grupos.flatMap((g) => g.capas.map((c) => [c.id, c.activa])));

/**
 * Control flotante del mapa: botón «Capas» que abre el panel de capas (agrupadas, con interruptores
 * y «Restablecer capas») y los botones de zoom. Esc o la ✕ cierran el panel y devuelven el foco al botón.
 * Figma: `Control de capas` (2158:14148).
 */
export function ControlDeCapas({ grupos, value: valueProp, onChange, defaultOpen = false, onZoomIn, onZoomOut, className }: ControlDeCapasProps) {
  const id = useId();
  const botonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(defaultOpen);
  const [inner, setInner] = useState(() => porDefecto(grupos));
  const value = valueProp ?? inner;

  const set = (next: Record<string, boolean>) => {
    if (valueProp === undefined) setInner(next);
    onChange?.(next);
  };

  const cerrar = () => {
    setOpen(false);
    botonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && cerrar();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className={[styles.control, className].filter(Boolean).join(' ')}>
      {open && (
        <section id={`${id}-panel`} className={styles.panel} aria-labelledby={`${id}-titulo`}>
          <div className={styles.encabezado}>
            <h2 id={`${id}-titulo`} className={styles.titulo}>Capas del mapa</h2>
            <IconButton icon={X} label="Cerrar capas" className={styles.cerrar} onClick={cerrar} />
          </div>
          {grupos.map((g) => (
            <div key={g.titulo} className={styles.grupo} role="group" aria-labelledby={`${id}-${g.titulo}`}>
              <p id={`${id}-${g.titulo}`} className={parts.eyebrow}>{g.titulo}</p>
              {g.capas.map((c) => (
                <label key={c.id} className={styles.capa}>
                  <span>{c.label}</span>
                  <Toggle checked={value[c.id] ?? false} label={c.label} onChange={(on) => set({ ...value, [c.id]: on })} />
                </label>
              ))}
            </div>
          ))}
          <hr className={parts.divisor} />
          <div className={styles.pie}>
            <Link onClick={() => set(porDefecto(grupos))}>Restablecer capas</Link>
          </div>
        </section>
      )}

      <button
        ref={botonRef}
        type="button"
        className={styles.boton}
        aria-expanded={open}
        aria-controls={open ? `${id}-panel` : undefined}
        onClick={() => setOpen(!open)}
      >
        <Layers size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        Capas
      </button>

      <div className={styles.zoom} role="group" aria-label="Zoom del mapa">
        <IconButton icon={Plus} label="Acercar" className={styles.zoomBtn} onClick={onZoomIn} />
        <span className={styles.zoomDivisor} aria-hidden="true" />
        <IconButton icon={Minus} label="Alejar" className={styles.zoomBtn} onClick={onZoomOut} />
      </div>
    </div>
  );
}
