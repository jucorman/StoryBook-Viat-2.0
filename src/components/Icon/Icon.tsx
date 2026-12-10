import type { LucideIcon, LucideProps } from 'lucide-react';

export type IconTone =
  | 'default'
  | 'subtle'
  | 'disabled'
  | 'inverse'
  | 'brand'
  | 'link'
  | 'success'
  | 'warning'
  | 'warning-strong'
  | 'danger';

export interface IconProps extends Omit<LucideProps, 'ref'> {
  /** Ícono de lucide-react (la librería de íconos del DS es Lucide). */
  icon: LucideIcon;
  /** Tamaño en px. El DS usa 16, 20 y 24. */
  size?: 16 | 20 | 24 | number;
  /** Color por token color/icon/*. Usa `inherit` para heredar currentColor. */
  tone?: IconTone | 'inherit';
  /** Texto accesible. Sin label el ícono es decorativo (aria-hidden). */
  label?: string;
}

/**
 * Ícono del DS VIAT: Lucide con trazo constante de 1.5 en todos los tamaños
 * y color por token `color/icon/*`.
 */
export function Icon({ icon: LucideComponent, size = 20, tone = 'inherit', label, style, ...rest }: IconProps) {
  return (
    <LucideComponent
      size={size}
      strokeWidth={1.5}
      absoluteStrokeWidth
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      style={{ color: tone === 'inherit' ? undefined : `var(--color-icon-${tone})`, flexShrink: 0, ...style }}
      {...rest}
    />
  );
}
