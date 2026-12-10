import { useEffect, useState, type KeyboardEvent } from 'react';
import { Minus, Plus } from 'lucide-react';
import { IconButton } from '../IconButton/IconButton';
import styles from './Stepper.module.css';

export interface StepperProps {
  /** Valor controlado. */
  value?: number;
  /** Valor inicial (no controlado). */
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  /** Nombre accesible del selector, p. ej. «Desde (zanja)». */
  'aria-label': string;
  disabled?: boolean;
  className?: string;
  /** Fuerza un estado visual para documentación. */
  'data-state'?: 'hover' | 'focus';
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/**
 * Selector numérico − / +. El valor se puede editar escribiendo y con las flechas ↑↓.
 * En el mínimo se deshabilita «−» y en el máximo «+».
 * Figma: `Stepper` (1391:126161). Se usa en Popover · Tramo (Desde/Hasta).
 */
export function Stepper({
  value: valueProp,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  onChange,
  disabled,
  className,
  'aria-label': ariaLabel,
  'data-state': dataState,
}: StepperProps) {
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);

  const commit = (next: number) => {
    const v = clamp(next, min, max);
    if (valueProp === undefined) setInner(v);
    setDraft(String(v));
    if (v !== value) onChange?.(v);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const map: Record<string, () => number> = {
      ArrowUp: () => value + step,
      ArrowDown: () => value - step,
      PageUp: () => value + step * 10,
      PageDown: () => value - step * 10,
      Home: () => min,
      End: () => max,
    };
    const fn = map[e.key];
    if (!fn) {
      if (e.key === 'Enter') commit(Number(draft) || value);
      return;
    }
    const next = fn();
    if (!Number.isFinite(next)) return;
    e.preventDefault();
    commit(next);
  };

  return (
    <div className={[styles.stepper, disabled && styles.disabled, className].filter(Boolean).join(' ')} data-state={dataState}>
      <IconButton
        icon={Minus}
        label={`Disminuir ${ariaLabel}`}
        tabIndex={-1}
        onMouseDown={(e) => e.preventDefault()}
        disabled={disabled || value <= min}
        onClick={() => commit(value - step)}
      />
      <input
        className={styles.count}
        role="spinbutton"
        inputMode="numeric"
        aria-label={ariaLabel}
        aria-valuenow={value}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        disabled={disabled}
        value={draft}
        onChange={(e) => setDraft(e.target.value.replace(/[^\d-]/g, ''))}
        onBlur={() => commit(Number(draft) || (draft === '0' ? 0 : value))}
        onKeyDown={onKeyDown}
        onFocus={(e) => e.target.select()}
      />
      <IconButton
        icon={Plus}
        label={`Aumentar ${ariaLabel}`}
        tabIndex={-1}
        onMouseDown={(e) => e.preventDefault()}
        disabled={disabled || value >= max}
        onClick={() => commit(value + step)}
      />
    </div>
  );
}
