import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { TooltipBubble } from '../Tooltip/Tooltip';
import styles from './RielDeZanjas.module.css';

/** Rango de zanjas, 1-indexado e inclusivo: [desde, hasta]. */
export type RangoZanjas = [number, number];

export interface RielDeZanjasProps {
  /** Cantidad de zanjas de la calle (Z1…Zn). */
  total: number;
  value?: RangoZanjas;
  defaultValue?: RangoZanjas;
  onChange?: (rango: RangoZanjas) => void;
  /** Prefijo accesible de los tiradores, p. ej. «Tramo a bloquear». */
  label?: string;
  disabled?: boolean;
  className?: string;
  /** Fuerza el estado visual de un tirador para documentación. */
  'data-state'?: { tirador: 0 | 1; estado: 'hover' | 'focus' | 'arrastrando' };
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * Selector de rango sobre zanjas ordenadas (Z1…Zn): pista + marcas + tramo + 2 tiradores.
 * Los tiradores se ajustan a la zanja más cercana; muestran «Zanja N» en hover, foco o arrastre.
 * Teclado: Tab entre tiradores, ←/→ mueven una zanja, RePág/AvPág cinco, Inicio/Fin a los extremos.
 * Figma: `Riel de zanjas` (1396:159) y `Tirador` (1395:31).
 */
export function RielDeZanjas({
  total,
  value: valueProp,
  defaultValue = [1, total],
  onChange,
  label = 'Tramo',
  disabled,
  className,
  'data-state': dataState,
}: RielDeZanjasProps) {
  const pistaRef = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState<RangoZanjas>(defaultValue);
  const value = valueProp ?? inner;
  const [activo, setActivo] = useState<{ i: 0 | 1; modo: 'hover' | 'focus' | 'arrastrando' } | null>(null);

  const set = (rango: RangoZanjas) => {
    if (rango[0] === value[0] && rango[1] === value[1]) return;
    if (valueProp === undefined) setInner(rango);
    onChange?.(rango);
  };

  const mover = (i: 0 | 1, zanja: number) => {
    const next: RangoZanjas = [...value];
    next[i] = i === 0 ? clamp(zanja, 1, value[1] - 1) : clamp(zanja, value[0] + 1, total);
    set(next);
  };

  const zanjaEn = (clientX: number) => {
    const r = pistaRef.current!.getBoundingClientRect();
    return Math.round(clamp((clientX - r.left) / r.width, 0, 1) * (total - 1)) + 1;
  };

  const pct = (zanja: number) => ((zanja - 1) / (total - 1)) * 100;

  const onPointerDownPista = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return;
    const z = zanjaEn(e.clientX);
    // Mueve el tirador más cercano y empieza a arrastrarlo.
    const i: 0 | 1 = Math.abs(z - value[0]) <= Math.abs(z - value[1]) && z <= value[1] - 1 ? 0 : 1;
    mover(i, z);
    e.currentTarget.setPointerCapture(e.pointerId);
    setActivo({ i, modo: 'arrastrando' });
    (e.currentTarget.querySelectorAll('[role=slider]')[i] as HTMLElement | undefined)?.focus({ preventScroll: true });
    e.preventDefault();
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (activo?.modo !== 'arrastrando') return;
    mover(activo.i, zanjaEn(e.clientX));
  };

  const onPointerUp = () => {
    if (activo?.modo === 'arrastrando') setActivo({ i: activo.i, modo: 'focus' });
  };

  const onKeyDown = (i: 0 | 1) => (e: KeyboardEvent<HTMLSpanElement>) => {
    const v = value[i];
    const map: Record<string, number> = {
      ArrowLeft: v - 1,
      ArrowDown: v - 1,
      ArrowRight: v + 1,
      ArrowUp: v + 1,
      PageDown: v - 5,
      PageUp: v + 5,
      Home: 1,
      End: total,
    };
    if (map[e.key] === undefined) return;
    e.preventDefault();
    mover(i, map[e.key]);
  };

  const estadoDe = (i: 0 | 1) =>
    dataState?.tirador === i ? dataState.estado : activo?.i === i ? activo.modo : undefined;

  return (
    <div className={[styles.riel, disabled && styles.disabled, className].filter(Boolean).join(' ')}>
      <div
        ref={pistaRef}
        className={styles.area}
        onPointerDown={onPointerDownPista}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className={styles.pista} aria-hidden="true" />
        {Array.from({ length: total }, (_, k) => (
          <span key={k} className={styles.marca} style={{ left: `${pct(k + 1)}%` }} aria-hidden="true" />
        ))}
        <div
          className={styles.tramo}
          style={{ left: `${pct(value[0])}%`, width: `${pct(value[1]) - pct(value[0])}%` }}
          aria-hidden="true"
        />
        {([0, 1] as const).map((i) => {
          const estado = estadoDe(i);
          return (
            <span
              key={i}
              role="slider"
              tabIndex={disabled ? -1 : 0}
              aria-label={`${label}: ${i === 0 ? 'desde' : 'hasta'}`}
              aria-valuemin={i === 0 ? 1 : value[0] + 1}
              aria-valuemax={i === 0 ? value[1] - 1 : total}
              aria-valuenow={value[i]}
              aria-valuetext={`Zanja ${value[i]}`}
              aria-disabled={disabled || undefined}
              className={styles.tirador}
              data-state={estado}
              style={{ left: `${pct(value[i])}%` }}
              onPointerEnter={() => activo?.modo !== 'arrastrando' && setActivo((a) => (a?.modo === 'focus' ? a : { i, modo: 'hover' }))}
              onPointerLeave={() => setActivo((a) => (a?.i === i && a.modo === 'hover' ? null : a))}
              onFocus={() => setActivo((a) => (a?.modo === 'arrastrando' ? a : { i, modo: 'focus' }))}
              onBlur={() => setActivo((a) => (a?.i === i && a.modo !== 'arrastrando' ? null : a))}
              onKeyDown={onKeyDown(i)}
            >
              {estado && (
                <TooltipBubble placement="top" className={styles.tooltip}>
                  Zanja {value[i]}
                </TooltipBubble>
              )}
            </span>
          );
        })}
      </div>
      <div className={styles.extremos} aria-hidden="true">
        <span>Z1</span>
        <span>Z{total}</span>
      </div>
    </div>
  );
}
