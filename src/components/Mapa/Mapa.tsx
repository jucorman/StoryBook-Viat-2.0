import type { ReactNode } from 'react';
import plano from '../../assets/mapa/nivel-de-acarreo.svg';
import styles from './Mapa.module.css';

export interface ElementoEnMapa {
  id: string;
  /** Posición en coordenadas del plano (0–1100 × 0–639). Es la punta / ancla del marcador. */
  x: number;
  y: number;
  contenido: ReactNode;
}

export interface MapaProps {
  /** Marcadores, grupos y eventos ubicados sobre el plano. */
  elementos?: ElementoEnMapa[];
  /** Capa libre por encima (lugares fuera de calle, leyenda, banda del modo histórico…). */
  children?: ReactNode;
  /** Zoom inicial (1 = plano completo). */
  defaultZoom?: number;
  /** Solo lectura (modo histórico): sin arrastre ni selección. */
  soloLectura?: boolean;
  alto?: number | string;
  /** Etiqueta accesible del mapa. */
  label?: string;
}

const ANCHO = 1100;
const ALTO = 639;

/**
 * Base del mapa del nivel de acarreo: plano de calles exportado de Figma, grilla de puntos y una capa
 * de elementos posicionados en coordenadas del plano. Se puede desplazar (scroll) cuando hay zoom.
 * Figma: `Mapa` · `nivel de acarreo` (1507:131576). El plano real lo entregará el sistema GIS de la mina;
 * este SVG es el de referencia del diseño.
 */
export function Mapa({ elementos = [], children, defaultZoom = 1, soloLectura, alto = 560, label = 'Mapa del nivel de acarreo' }: MapaProps) {
  const zoom = defaultZoom;
  return (
    <div className={styles.mapa} style={{ height: alto }} role="region" aria-label={label} aria-readonly={soloLectura || undefined}>
      <div className={styles.mapaLienzo} style={{ width: `${zoom * 100}%`, aspectRatio: `${ANCHO} / ${ALTO}` }}>
        <img src={plano} alt="" className={styles.mapaPlano} draggable={false} />
        {elementos.map((e) => (
          <div key={e.id} className={styles.mapaElemento} style={{ left: `${(e.x / ANCHO) * 100}%`, top: `${(e.y / ALTO) * 100}%`, pointerEvents: soloLectura ? 'none' : undefined }}>
            {e.contenido}
          </div>
        ))}
      </div>
      {children && <div className={styles.mapaCapa}>{children}</div>}
    </div>
  );
}
