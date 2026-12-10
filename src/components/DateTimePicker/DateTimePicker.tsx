import { useRef, useState } from 'react';
import { Calendar } from 'lucide-react';
import { Field, type FieldProps } from '../_internal/Field';
import control from '../_internal/control.module.css';
import styles from './DateTimePicker.module.css';

export interface DateTimePickerProps extends Omit<FieldProps, 'className'> {
  /** Valor controlado en formato `YYYY-MM-DDTHH:mm` (el de `<input type="datetime-local">`). */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Límites en el mismo formato. Úsalos, p. ej., para que el término sea posterior al inicio. */
  min?: string;
  max?: string;
  placeholder?: string;
  readOnly?: boolean;
  name?: string;
  id?: string;
  className?: string;
  /** Nombre accesible cuando no hay `label`. */
  'aria-label'?: string;
  /** Fuerza un estado visual para documentación. */
  'data-state'?: 'hover' | 'focus';
}

/** `2026-10-21T06:00` → `21/10/2026 · 06:00` (formato de Figma). */
export function formatearFechaHora(v: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(v);
  return m ? `${m[3]}/${m[2]}/${m[1]} · ${m[4]}:${m[5]}` : v;
}

/**
 * Selector de fecha y hora (40px) para la línea de tiempo y el inicio/fin de mantención.
 * Muestra el valor como «21/10/2026 · 06:00» y abre el selector nativo del navegador
 * al hacer clic o con Enter/Espacio; también se puede escribir con el teclado.
 * Con `label`/`helper`/`error` se renderiza como Date Field.
 * Figma: `Date Time Picker` (102:17) y `Date Field` (659:1691).
 */
export function DateTimePicker({
  label,
  optional,
  helper,
  error,
  disabled,
  value: valueProp,
  defaultValue = '',
  onChange,
  min,
  max,
  placeholder = 'Seleccionar fecha y hora',
  readOnly,
  name,
  id,
  className,
  'aria-label': ariaLabel,
  'data-state': dataState,
}: DateTimePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [inner, setInner] = useState(defaultValue);
  const value = valueProp ?? inner;

  const abrir = () => {
    const el = inputRef.current;
    if (!el || disabled || readOnly) return;
    try {
      el.showPicker();
    } catch {
      el.focus();
    }
  };

  return (
    <Field label={label} optional={optional} helper={helper} error={error} disabled={disabled} className={className} id={id}>
      {({ id: fieldId, describedBy, invalid }) => (
        <div
          className={`${control.control} ${styles.box}`}
          aria-invalid={invalid || undefined}
          aria-readonly={readOnly || undefined}
          data-disabled={disabled || undefined}
          data-state={dataState}
          onClick={abrir}
        >
          <span className={value ? styles.value : styles.placeholder} aria-hidden="true">
            {value ? formatearFechaHora(value) : placeholder}
          </span>
          {!readOnly && <Calendar className={styles.icon} size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />}
          <input
            ref={inputRef}
            id={fieldId}
            type="datetime-local"
            className={styles.native}
            name={name}
            value={value}
            min={min}
            max={max}
            disabled={disabled}
            readOnly={readOnly}
            aria-label={ariaLabel}
            aria-invalid={invalid || undefined}
            aria-describedby={describedBy}
            onChange={(e) => {
              if (valueProp === undefined) setInner(e.target.value);
              onChange?.(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                abrir();
              }
            }}
          />
        </div>
      )}
    </Field>
  );
}
