import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /**
   * Texto de la fila (Figma: Checkbox Field). Sin label se renderiza solo la caja
   * (Figma: Checkbox) y debes pasar `aria-label`.
   */
  label?: ReactNode;
  /** Estado de error de validación (borde rojo). */
  invalid?: boolean;
}

/**
 * Checkbox de 20px. Con `label`, toda la fila es el área de clic
 * (alto mínimo 32px, WCAG 2.5.8 ≥ 24px) y el hover pinta la fila completa.
 * Figma: `Checkbox` (101:8) y `Checkbox Field` (673:34).
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, invalid = false, className, id, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;

  const box = (
    <span className={styles.boxWrap}>
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        className={styles.input}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        {...rest}
      />
      <span className={styles.box} aria-hidden="true">
        <svg className={styles.check} width="14" height="11" viewBox="0 0 14 11" fill="none">
          <path d="M1.5 5.5L5 9L12.5 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </span>
  );

  if (!label) {
    return <span className={[styles.root, invalid && styles.invalid, className].filter(Boolean).join(' ')}>{box}</span>;
  }

  return (
    <label
      htmlFor={inputId}
      className={[styles.root, styles.field, invalid && styles.invalid, disabled && styles.disabled, className]
        .filter(Boolean)
        .join(' ')}
    >
      {box}
      <span className={styles.label}>{label}</span>
    </label>
  );
});
