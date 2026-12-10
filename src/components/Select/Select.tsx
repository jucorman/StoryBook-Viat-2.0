import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Field, type FieldProps } from '../_internal/Field';
import control from '../_internal/control.module.css';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<FieldProps, 'className'> {
  options: SelectOption[];
  /** Valor controlado. */
  value?: string | null;
  /** Valor inicial si no es controlado. */
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  /** Texto cuando no hay selección. Ej.: «Seleccionar operador…». */
  placeholder?: string;
  readOnly?: boolean;
  /** Abre el menú al montar (útil para documentación). */
  defaultOpen?: boolean;
  /** Nombre accesible si no hay `label`. */
  'aria-label'?: string;
  /** Fuerza un estado visual en documentación (hover, focus). */
  'data-state'?: string;
  id?: string;
  name?: string;
  className?: string;
  /** Contenido extra al final del menú (p. ej. un enlace «Ver todos»). */
  footer?: ReactNode;
}

/**
 * Selector de una opción con menú desplegable propio.
 * Teclado: ↑/↓ mueven, Enter/Espacio eligen, Esc cierra, Inicio/Fin y búsqueda por letra.
 * Figma: `Select` (99:12), `Select (Open)` (99:16) y `Select Field` (659:1656).
 */
export function Select({
  options,
  value,
  defaultValue = null,
  onChange,
  placeholder = 'Seleccionar…',
  label,
  optional,
  helper,
  error,
  disabled,
  readOnly,
  defaultOpen = false,
  className,
  id,
  name,
  footer,
  ...rest
}: SelectProps) {
  const [internal, setInternal] = useState<string | null>(defaultValue);
  const selected = value !== undefined ? value : internal;
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState<number>(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const typeahead = useRef({ text: '', t: 0 });
  const listId = useId();

  const selectedOption = options.find((o) => o.value === selected);
  const enabledIdx = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  const openMenu = () => {
    if (disabled || readOnly) return;
    const idx = options.findIndex((o) => o.value === selected);
    setActive(idx >= 0 ? idx : enabledIdx[0] ?? -1);
    setOpen(true);
  };

  const choose = (i: number) => {
    const opt = options[i];
    if (!opt || opt.disabled) return;
    if (value === undefined) setInternal(opt.value);
    onChange?.(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const move = (dir: 1 | -1) => {
    const pos = enabledIdx.indexOf(active);
    const next = enabledIdx[Math.min(Math.max(pos + dir, 0), enabledIdx.length - 1)];
    if (next !== undefined) setActive(next);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled || readOnly) return;
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp':
        e.preventDefault();
        if (!open) openMenu();
        else move(e.key === 'ArrowDown' ? 1 : -1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (open && active >= 0) choose(active);
        else openMenu();
        break;
      case 'Escape':
        if (open) {
          e.preventDefault();
          setOpen(false);
        }
        break;
      case 'Home':
      case 'End':
        if (open) {
          e.preventDefault();
          setActive(e.key === 'Home' ? enabledIdx[0] : enabledIdx[enabledIdx.length - 1]);
        }
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const now = Date.now();
          const ta = typeahead.current;
          ta.text = now - ta.t > 600 ? e.key.toLowerCase() : ta.text + e.key.toLowerCase();
          ta.t = now;
          const match = options.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(ta.text));
          if (match >= 0) {
            if (!open) openMenu();
            setActive(match);
          }
        }
    }
  };

  return (
    <Field label={label} optional={optional} helper={helper} error={error} disabled={disabled} className={className} id={id}>
      {({ id: fieldId, describedBy, invalid }) => (
        <div ref={rootRef} className={styles.root}>
          <button
            ref={triggerRef}
            id={fieldId}
            type="button"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listId}
            aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
            aria-invalid={invalid || undefined}
            aria-readonly={readOnly || undefined}
            aria-describedby={describedBy}
            aria-label={rest['aria-label']}
            data-state={rest['data-state']}
            disabled={disabled}
            className={`${control.control} ${styles.trigger}`}
            onClick={() => (open ? setOpen(false) : openMenu())}
            onKeyDown={onKeyDown}
          >
            <span className={selectedOption ? styles.value : styles.placeholder}>{selectedOption?.label ?? placeholder}</span>
            {!readOnly && (
              <svg className={styles.caret} width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
                <path d="M5 6L0.67 1.5H9.33L5 6Z" fill="currentColor" />
              </svg>
            )}
          </button>
          {name && <input type="hidden" name={name} value={selected ?? ''} />}
          {open && (
            <ul id={listId} role="listbox" aria-labelledby={fieldId} className={styles.menu}>
              {options.map((o, i) => (
                <li
                  key={o.value}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={o.value === selected}
                  aria-disabled={o.disabled || undefined}
                  className={[styles.item, i === active && styles.active].filter(Boolean).join(' ')}
                  onMouseEnter={() => !o.disabled && setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                >
                  {o.label}
                  {o.value === selected && (
                    <svg className={styles.check} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 8.5L6.5 12L13 4.5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </li>
              ))}
              {footer && <li role="presentation" className={styles.footer}>{footer}</li>}
            </ul>
          )}
        </div>
      )}
    </Field>
  );
}
