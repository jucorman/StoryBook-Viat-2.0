import type { ReactNode } from 'react';
import { History } from 'lucide-react';
import equipos from '../../assets/menu/equipos.svg';
import eventos from '../../assets/menu/eventos.svg';
import turno from '../../assets/menu/turno.svg';
import resumen from '../../assets/menu/resumen.svg';
import styles from './MenuLateral.module.css';

/** Glifo propio del DS dibujado como máscara, para que tome el color del texto. */
function Glifo({ src }: { src: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-block',
        width: 24,
        height: 24,
        flexShrink: 0,
        backgroundColor: 'currentColor',
        mask: `url("${src}") center / contain no-repeat`,
        WebkitMask: `url("${src}") center / contain no-repeat`,
      }}
    />
  );
}

export interface ItemMenu {
  id: string;
  label: string;
  icono: ReactNode;
  /** Deshabilita el ítem (p. ej. sin permiso para ese panel). */
  disabled?: boolean;
}

/** Ítems del rail de VIAT (decisión 26-oct-2026, wireframe 04A). */
export const itemsMenuVIAT: ItemMenu[] = [
  { id: 'equipos', label: 'Equipos', icono: <Glifo src={equipos} /> },
  { id: 'eventos', label: 'Eventos', icono: <Glifo src={eventos} /> },
  { id: 'turno', label: 'Turno', icono: <Glifo src={turno} /> },
  { id: 'resumen', label: 'Resumen', icono: <Glifo src={resumen} /> },
  { id: 'historial', label: 'Historial', icono: <History size={24} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" /> },
];

export interface MenuLateralProps {
  /** Ítems del rail. Por defecto, los de VIAT. */
  items?: ItemMenu[];
  /** id del ítem activo (panel abierto). `null` = ninguno. */
  activo?: string | null;
  onSeleccionar?: (id: string) => void;
  /** Nombre accesible de la navegación. */
  label?: string;
  className?: string;
}

/**
 * Rail de navegación lateral (72px) que abre los paneles del turno.
 * Figma: `menu lateral` (790:2719) con `WF/Rail Item` (600:18).
 */
export function MenuLateral({
  items = itemsMenuVIAT,
  activo = null,
  onSeleccionar,
  label = 'Paneles del turno',
  className,
}: MenuLateralProps) {
  return (
    <nav aria-label={label} className={[styles.menu, className].filter(Boolean).join(' ')}>
      <ul className={styles.lista}>
        {items.map((item) => (
          <li key={item.id}>
            <RailItem
              label={item.label}
              icono={item.icono}
              activo={item.id === activo}
              disabled={item.disabled}
              onClick={() => onSeleccionar?.(item.id)}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export interface RailItemProps {
  label: string;
  icono: ReactNode;
  activo?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  /** Fuerza un estado visual (solo para matrices de documentación). */
  'data-state'?: 'hover' | 'focus';
}

/** Ítem del rail: ícono de 24px + etiqueta, 72×64. Figma: `WF/Rail Item` (600:18). */
export function RailItem({ label, icono, activo = false, disabled, onClick, ...rest }: RailItemProps) {
  return (
    <button
      type="button"
      className={[styles.item, activo && styles.activo].filter(Boolean).join(' ')}
      aria-current={activo ? 'page' : undefined}
      disabled={disabled}
      onClick={onClick}
      {...rest}
    >
      {icono}
      <span className={styles.label}>{label}</span>
    </button>
  );
}
