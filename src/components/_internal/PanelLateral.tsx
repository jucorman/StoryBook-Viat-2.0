import { useId, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { IconButton } from '../IconButton/IconButton';
import styles from './PanelLateral.module.css';

export interface PanelLateralProps {
  titulo: string;
  subtitulo?: ReactNode;
  onCerrar?: () => void;
  /** Acción extra en el encabezado (p. ej. expandir la Vista general). */
  accion?: ReactNode;
  cargando?: boolean;
  children: ReactNode;
  className?: string;
}

/** Estructura común de los paneles del menú lateral: 320px, encabezado con ✕ y contenido con scroll. */
export function PanelLateral({ titulo, subtitulo, onCerrar, accion, cargando, children, className }: PanelLateralProps) {
  const tituloId = useId();
  return (
    <aside className={[styles.panel, className].filter(Boolean).join(' ')} aria-labelledby={tituloId} aria-busy={cargando || undefined}>
      <header className={styles.encabezado}>
        <div className={styles.titulos}>
          <h2 id={tituloId} className={styles.titulo}>{titulo}</h2>
          {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
        </div>
        {accion}
        {onCerrar && <IconButton icon={X} label={`Cerrar panel ${titulo}`} onClick={onCerrar} />}
      </header>
      {children}
    </aside>
  );
}

/** Rótulo de sección en mayúsculas (Label/Eyebrow), p. ej. «EN CURSO · 3». */
export function Eyebrow({ children, id }: { children: ReactNode; id?: string }) {
  return <p id={id} className={styles.eyebrow}>{children}</p>;
}

export const panelStyles = styles;
