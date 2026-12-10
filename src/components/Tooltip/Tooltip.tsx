import { cloneElement, isValidElement, useId, useState, type ReactElement, type ReactNode } from 'react';
import styles from './Tooltip.module.css';

export type TooltipPlacement = 'top' | 'bottom' | 'right' | 'left';

export interface TooltipBubbleProps {
  /** Texto del tooltip (Caption/Medium). */
  children: ReactNode;
  /** Lado del elemento donde aparece el globo. `top` = flecha apunta hacia abajo. */
  placement?: TooltipPlacement;
  id?: string;
  className?: string;
}

/** Globo estático del tooltip (Figma: `Tooltip` 1395:21). Útil para el riel o el arrastre en el mapa. */
export function TooltipBubble({ children, placement = 'top', id, className }: TooltipBubbleProps) {
  return (
    <span id={id} role="tooltip" className={[styles.bubbleWrap, styles[placement], className].filter(Boolean).join(' ')}>
      <span className={styles.bubble}>{children}</span>
      <svg className={styles.arrow} width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
        <path d="M5 6L0.67 1.5H9.33L5 6Z" fill="currentColor" />
      </svg>
    </span>
  );
}

export interface TooltipProps {
  /** Contenido del tooltip. */
  content: ReactNode;
  placement?: TooltipPlacement;
  /** Elemento disparador (debe aceptar foco). */
  children: ReactElement;
  /** Fuerza visibilidad (p. ej. mientras se arrastra). */
  open?: boolean;
}

/**
 * Tooltip informativo, no interactivo. Aparece en hover/foco y desaparece solo.
 * Figma: `Tooltip` (1395:21).
 */
export function Tooltip({ content, placement = 'top', children, open }: TooltipProps) {
  const [hovered, setHovered] = useState(false);
  const id = useId();
  const visible = open ?? hovered;

  const trigger = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, { 'aria-describedby': visible ? id : undefined })
    : children;

  return (
    <span
      className={styles.anchor}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      onKeyDown={(e) => e.key === 'Escape' && setHovered(false)}
    >
      {trigger}
      {visible && (
        <TooltipBubble id={id} placement={placement} className={styles.floating}>
          {content}
        </TooltipBubble>
      )}
    </span>
  );
}
