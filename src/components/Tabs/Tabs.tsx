import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import styles from './Tabs.module.css';

export interface TabItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
  /** Contenido del panel. Si ninguna pestaña lo trae, solo se renderiza la barra. */
  content?: ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  /** Pestaña activa (controlado). */
  value?: string;
  /** Pestaña activa inicial (no controlado). Por defecto, la primera habilitada. */
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Nombre accesible de la barra. */
  'aria-label'?: string;
  className?: string;
}

/**
 * Pestañas con indicador naranja de 2px bajo la activa.
 * Teclado: ←/→ mueven y activan, Inicio/Fin van a los extremos.
 * Figma: `Tab` (105:36).
 */
export function Tabs({ items, value, defaultValue, onChange, className, ...rest }: TabsProps) {
  const firstEnabled = items.find((i) => !i.disabled)?.value;
  const [internal, setInternal] = useState(defaultValue ?? firstEnabled);
  const current = value ?? internal;
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasPanels = items.some((i) => i.content !== undefined);

  const select = (v: string) => {
    if (value === undefined) setInternal(v);
    onChange?.(v);
  };

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
    const pos = enabled.indexOf(index);
    let next: number | undefined;
    if (e.key === 'ArrowRight') next = enabled[(pos + 1) % enabled.length];
    if (e.key === 'ArrowLeft') next = enabled[(pos - 1 + enabled.length) % enabled.length];
    if (e.key === 'Home') next = enabled[0];
    if (e.key === 'End') next = enabled[enabled.length - 1];
    if (next === undefined) return;
    e.preventDefault();
    refs.current[next]?.focus();
    select(items[next].value);
  };

  return (
    <div className={className}>
      <div role="tablist" aria-label={rest['aria-label']} className={styles.list}>
        {items.map((item, i) => {
          const selected = item.value === current;
          return (
            <button
              key={item.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.value}`}
              aria-selected={selected}
              aria-controls={hasPanels ? `${baseId}-panel-${item.value}` : undefined}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              className={styles.tab}
              onClick={() => select(item.value)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <span className={styles.label}>{item.label}</span>
              <span className={styles.indicator} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      {hasPanels &&
        items.map((item) => (
          <div
            key={item.value}
            role="tabpanel"
            id={`${baseId}-panel-${item.value}`}
            aria-labelledby={`${baseId}-tab-${item.value}`}
            hidden={item.value !== current}
            tabIndex={0}
            className={styles.panel}
          >
            {item.content}
          </div>
        ))}
    </div>
  );
}

/** Pestaña suelta, solo para documentar estados (Figma: Tab · State). */
export function TabPreview({ label, state }: { label: string; state: 'default' | 'active' | 'hover' | 'focus' | 'disabled' }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={state === 'active'}
      disabled={state === 'disabled'}
      data-state={state}
      className={styles.tab}
    >
      <span className={styles.label}>{label}</span>
      <span className={styles.indicator} aria-hidden="true" />
    </button>
  );
}
