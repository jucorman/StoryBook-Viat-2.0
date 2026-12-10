import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import styles from './Link.module.css';

type CommonProps = {
  /** Siempre un verbo: «Bloquear calle completa», «Volver a Z4–Z12». */
  children: ReactNode;
  className?: string;
};

export type LinkProps =
  | (CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'>)
  | (CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>);

/**
 * Enlace de acción secundaria en texto (sin botón). Hover con fondo suave; foco con anillo.
 * Se renderiza como `<a>` si recibe `href`, o como `<button>` si es una acción.
 * Figma: `Enlace` (1395:38).
 */
export const Link = forwardRef<HTMLAnchorElement | HTMLButtonElement, LinkProps>(function Link(props, ref) {
  const { className, children, ...rest } = props;
  const cls = [styles.link, className].filter(Boolean).join(' ');

  if (props.href !== undefined) {
    return (
      <a ref={ref as React.Ref<HTMLAnchorElement>} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={cls}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
});
