import { useId, type ReactNode } from 'react';
import styles from './Field.module.css';

export interface FieldProps {
  /** Etiqueta visible (Body SM/Medium). */
  label?: ReactNode;
  /** Agrega «(opcional)» junto a la etiqueta. */
  optional?: boolean;
  /** Texto de ayuda bajo el campo. En Disabled, úsalo para explicar el motivo. */
  helper?: ReactNode;
  /**
   * Mensaje de error. Reemplaza al helper y pinta el campo en estado Error.
   * Repite el valor ingresado en negrita: «No encontramos el equipo <b>Pala 81</b>».
   */
  error?: ReactNode;
  disabled?: boolean;
  className?: string;
}

export interface FieldRenderProps {
  id: string;
  describedBy?: string;
  invalid: boolean;
}

/** Envoltorio Label + campo + Helper compartido por Text Field, Textarea Field y Select Field. */
export function Field({
  label,
  optional,
  helper,
  error,
  disabled,
  className,
  id: idProp,
  children,
}: FieldProps & { id?: string; children: (p: FieldRenderProps) => ReactNode }) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const messageId = `${id}-msg`;
  const message = error ?? helper;
  const invalid = Boolean(error);

  return (
    <div className={[styles.field, disabled && styles.disabled, className].filter(Boolean).join(' ')}>
      {label && (
        <label htmlFor={id} className={styles.labelRow}>
          <span className={styles.label}>{label}</span>
          {optional && <span className={styles.optional}>(opcional)</span>}
        </label>
      )}
      {children({ id, describedBy: message ? messageId : undefined, invalid })}
      {message && (
        <div id={messageId} className={[styles.helperRow, invalid && styles.error].filter(Boolean).join(' ')} aria-live={invalid ? 'polite' : undefined}>
          {invalid && <AlertIcon />}
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}

/** Ícono de alerta de 14px (Figma: icon-alert en helper-row). */
function AlertIcon() {
  return (
    <svg className={styles.alert} width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="7" cy="7" r="7" fill="currentColor" />
      <rect x="6.25" y="3.25" width="1.5" height="4.75" rx="0.75" fill="var(--neutral-0)" />
      <rect x="6.25" y="9.25" width="1.5" height="1.5" rx="0.75" fill="var(--neutral-0)" />
    </svg>
  );
}
