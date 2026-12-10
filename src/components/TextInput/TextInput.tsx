import { forwardRef, type InputHTMLAttributes } from 'react';
import { Field, type FieldProps } from '../_internal/Field';
import control from '../_internal/control.module.css';
import styles from './TextInput.module.css';

export interface TextInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    Omit<FieldProps, 'disabled' | 'className'> {
  /** Clase del contenedor (Field). */
  className?: string;
}

/**
 * Campo de texto de una línea (40px). Con `label`/`helper`/`error` se renderiza como
 * Text Field: Label + campo + Helper.
 * Figma: `Text Field` (654:82) con `Text Input` anidado.
 */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, optional, helper, error, className, id, disabled, readOnly, ...rest },
  ref,
) {
  return (
    <Field label={label} optional={optional} helper={helper} error={error} disabled={disabled} className={className} id={id}>
      {({ id: fieldId, describedBy, invalid }) => (
        <input
          ref={ref}
          id={fieldId}
          className={`${control.control} ${styles.input}`}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          {...rest}
        />
      )}
    </Field>
  );
});
