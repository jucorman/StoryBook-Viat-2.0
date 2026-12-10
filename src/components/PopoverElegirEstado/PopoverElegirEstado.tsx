import { useEffect, useId, useRef, type KeyboardEvent } from 'react';
import { Popover, type PopoverPunta } from '../Popover/Popover';
import { Button } from '../Button/Button';
import { OpcionDeEstado } from './OpcionDeEstado';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import parts from '../Popover/popoverParts.module.css';
import styles from './PopoverElegirEstado.module.css';

export type EleccionEstado = 'mantener' | 'operativo' | 'fuera-de-servicio' | 'estacionado';

export interface PopoverElegirEstadoProps {
  /** Nombre del equipo, p. ej. «Jumbo 09». */
  equipo: string;
  /** Contexto, p. ej. «Soltado en Calle 14» o «Calle 33 → Calle 14». */
  ruta: string;
  /**
   * Reposicionar: el equipo ya tenía estado. Se ofrece primero «Mantener <estado>»
   * para no volver a llenar el operador.
   */
  reposicionar?: { estado: Exclude<EstadoEquipo, 'sin-posicionar'>; detalle: string };
  onElegir?: (eleccion: EleccionEstado) => void;
  /** Cancelar devuelve el equipo a su lugar (también con Esc). */
  onCancel?: () => void;
  /** Texto del botón cancelar, p. ej. «Cancelar · vuelve a Calle 33». */
  cancelarLabel?: string;
  punta?: PopoverPunta;
  /** Enfoca la primera opción al montar. */
  autoFocus?: boolean;
  className?: string;
}

const nombreEstado = { operativo: 'Operativo', estacionado: 'Estacionado', 'fuera-de-servicio': 'Fuera de servicio' };

const opciones: { eleccion: Exclude<EleccionEstado, 'mantener'>; accion: string; ayuda: string }[] = [
  { eleccion: 'operativo', accion: 'Asignar', ayuda: 'Queda operativo con un operador' },
  { eleccion: 'fuera-de-servicio', accion: 'Fuera de servicio', ayuda: 'Registra la falla y quién la reporta' },
  { eleccion: 'estacionado', accion: 'Estacionar', ayuda: 'Queda detenido en esta calle' },
];

/**
 * Aparece al soltar un equipo en una calle. «Al soltar» ofrece 3 estados; «Reposicionar»
 * muestra la ruta y ofrece primero mantener el estado actual. Filas completas clicables;
 * ↑↓ recorren, Enter elige y Esc cancela (devuelve el equipo).
 * Figma: `Popover · Elegir estado` (1607:128).
 */
export function PopoverElegirEstado({
  equipo,
  ruta,
  reposicionar,
  onElegir,
  onCancel,
  cancelarLabel = 'Cancelar · vuelve al panel',
  punta = 'left',
  autoFocus,
  className,
}: PopoverElegirEstadoProps) {
  const tituloId = useId();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocus) menuRef.current?.querySelector<HTMLElement>('[role=menuitem]')?.focus();
  }, [autoFocus]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      onCancel?.();
      return;
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? []);
    const i = items.indexOf(document.activeElement as HTMLElement);
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? items.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
    e.preventDefault();
    items[next]?.focus();
  };

  return (
    <Popover
      variante="panel"
      punta={punta}
      puntaOffset={punta === 'left' || punta === 'right' ? 29 : undefined}
      role="dialog"
      aria-labelledby={tituloId}
      className={[styles.popover, className].filter(Boolean).join(' ')}
      onKeyDown={onKeyDown}
    >
      <div className={styles.encabezado}>
        <p id={tituloId} className={styles.equipo}>{equipo}</p>
        <p className={styles.ruta}>{ruta}</p>
      </div>

      <div ref={menuRef} role="menu" aria-labelledby={tituloId} className={styles.menu}>
        {reposicionar && (
          <OpcionDeEstado
            estado={reposicionar.estado}
            accion={`Mantener ${nombreEstado[reposicionar.estado]}`}
            ayuda={reposicionar.detalle}
            destacada
            onClick={() => onElegir?.('mantener')}
          />
        )}
        <p className={`${parts.eyebrow} ${styles.separador}`} role="presentation">
          {reposicionar ? 'O cambiar estado' : '¿Qué estado tiene?'}
        </p>
        {opciones.map((o) => (
          <OpcionDeEstado key={o.eleccion} estado={o.eleccion} accion={o.accion} ayuda={o.ayuda} onClick={() => onElegir?.(o.eleccion)} />
        ))}
      </div>

      <hr className={parts.divisor} />
      <div className={styles.pie}>
        <Button variant="tertiary" onClick={onCancel}>{cancelarLabel}</Button>
        <kbd className={styles.esc}>Esc</kbd>
      </div>
    </Popover>
  );
}
