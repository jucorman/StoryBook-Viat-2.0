import { forwardRef, type ButtonHTMLAttributes } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Icon } from '../Icon/Icon';
import styles from './IconButton.module.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Ícono Lucide (Figma: Plus, Close, Calendar, Lock, Minus, Lock open, Trash, Ellipsis). */
  icon: LucideIcon;
  /** Nombre accesible obligatorio: el botón no tiene texto visible. */
  label: string;
}

/**
 * Botón cuadrado de 36px con ícono de 20px.
 * Figma: `Icon Button` (78:17).
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={[styles.iconButton, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <Icon icon={icon} size={20} />
    </button>
  );
});
