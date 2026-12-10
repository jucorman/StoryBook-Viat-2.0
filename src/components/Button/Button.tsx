import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Spinner } from '../_internal/Spinner';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'link' | 'danger';
export type ButtonSize = 'md' | 'sm';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Tipo (Figma: Type). Danger solo para acciones destructivas o irreversibles. */
  variant?: ButtonVariant;
  /** md = 38px de alto (Button), sm = 30px (Button_sm). */
  size?: ButtonSize;
  /** Muestra el spinner y bloquea la interacción (Figma: State=Loading). */
  loading?: boolean;
  /** Estado abierto/seleccionado. Solo aplica a Tertiary (Figma: State=Selected). */
  selected?: boolean;
  /** Ícono opcional a la izquierda del texto. */
  iconLeft?: ReactNode;
  children: ReactNode;
}

/**
 * Botón de acción de VIAT.
 * Figma: `Button` (13:14) y `Button_sm` (894:14658).
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    selected = false,
    iconLeft,
    disabled,
    className,
    children,
    type = 'button',
    onClick,
    ...rest
  },
  ref,
) {
  const classes = [
    styles.button,
    styles[variant],
    styles[size],
    loading && styles.loading,
    selected && variant === 'tertiary' && styles.selected,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-pressed={variant === 'tertiary' && selected ? true : undefined}
      data-loading={loading || undefined}
      onClick={loading ? undefined : onClick}
      {...rest}
    >
      {iconLeft && <span className={styles.icon}>{iconLeft}</span>}
      <span className={styles.label}>{children}</span>
      {loading && variant !== 'link' && <Spinner />}
    </button>
  );
});
