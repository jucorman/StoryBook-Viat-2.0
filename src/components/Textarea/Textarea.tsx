import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { Field, type FieldProps } from '../_internal/Field';
import control from '../_internal/control.module.css';
import styles from './Textarea.module.css';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement>,
    Omit<FieldProps, 'disabled' | 'className'> {
  className?: string;
}

/**
 * Campo de texto multilínea (alto mínimo 88px, 3 líneas). Con `label`/`helper`/`error`
 * se renderiza como Textarea Field.
 * Figma: `Textarea` (222:21) y `Textarea Field` (659:1716).
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, optional, helper, error, className, id, disabled, rows = 3, ...rest },
  ref,
) {
  return (
    <Field label={label} optional={optional} helper={helper} error={error} disabled={disabled} className={className} id={id}>
      {({ id: fieldId, describedBy, invalid }) => (
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          className={`${control.control} ${styles.textarea}`}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          {...rest}
        />
      )}
    </Field>
  );
});
