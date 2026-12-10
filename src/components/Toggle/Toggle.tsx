import { forwardRef, useState, type ButtonHTMLAttributes } from 'react';
import styles from './Toggle.module.css';

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'value'> {
  /** Estado controlado. */
  checked?: boolean;
  /** Estado inicial si no es controlado. */
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  /** Nombre accesible si no hay un <label> asociado. */
  label?: string;
}

/**
 * Interruptor On/Off. On = pista naranja con perilla a la derecha;
 * Off = pista gris con borde y perilla a la izquierda.
 * Figma: `Toggle` (15:10).
 */
export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { checked, defaultChecked = false, onChange, label, className, disabled, onClick, ...rest },
  ref,
) {
  const [internal, setInternal] = useState(defaultChecked);
  const isOn = checked ?? internal;

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-label={label}
      disabled={disabled}
      className={[styles.toggle, isOn && styles.on, className].filter(Boolean).join(' ')}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (checked === undefined) setInternal(!isOn);
        onChange?.(!isOn);
      }}
      {...rest}
    >
      <span className={styles.knob} aria-hidden="true" />
    </button>
  );
});
