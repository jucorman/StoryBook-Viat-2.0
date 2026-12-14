import { Badge } from '../Badge/Badge';
import styles from './LineStatusIndicator.module.css';

export interface LineStatusIndicatorProps {
  nombre: string;
  /** Verde = operativa; Rojo = fuera de servicio. */
  operativa: boolean;
  /** Texto del chip; por defecto «Operativo» / «Fuera de servicio». */
  estado?: string;
}

/** Línea de transporte con barra de color y chip de estado. Figma: `Line Status Indicator` (235:11). */
export function LineStatusIndicator({ nombre, operativa, estado }: LineStatusIndicatorProps) {
  return (
    <span className={styles.linea}>
      <span className={styles.barra} data-operativa={operativa} aria-hidden />
      <span className={styles.nombre}>{nombre}</span>
      <Badge status={operativa ? 'operativo' : 'fuera-de-servicio'}>{estado}</Badge>
    </span>
  );
}
