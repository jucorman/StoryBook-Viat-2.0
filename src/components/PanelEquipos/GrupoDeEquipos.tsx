import { useId, useState, type ReactNode } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import styles from './PanelEquipos.module.css';

export interface GrupoDeEquiposProps {
  /** Estado de los equipos del grupo: define color de franja, fondo, indicador y conteo. */
  estado: EstadoEquipo;
  titulo: string;
  conteo: number;
  /** Abierto/cerrado controlado. */
  abierto?: boolean;
  defaultAbierto?: boolean;
  onAlternar?: (abierto: boolean) => void;
  children?: ReactNode;
  className?: string;
}

/**
 * Grupo plegable del Panel Equipos: franja izquierda de 3px (`color/marker/*`),
 * indicador de estado y conteo en color de etiqueta.
 * Figma: `Grupo de equipos` (1721:6902) y `Grupo · Sin posicionar` (1617:2753).
 */
export function GrupoDeEquipos({
  estado,
  titulo,
  conteo,
  abierto: abiertoProp,
  defaultAbierto = false,
  onAlternar,
  children,
  className,
}: GrupoDeEquiposProps) {
  const [interno, setInterno] = useState(defaultAbierto);
  const abierto = abiertoProp ?? interno;
  const contenidoId = useId();
  const Chevron = abierto ? ChevronDown : ChevronRight;

  return (
    <section className={[styles.grupo, styles[`grupo-${estado}`], className].filter(Boolean).join(' ')}>
      <h3 className={styles.grupoTitulo}>
        <button
          type="button"
          className={styles.grupoEncabezado}
          aria-expanded={abierto}
          aria-controls={contenidoId}
          onClick={() => {
            if (abiertoProp === undefined) setInterno(!abierto);
            onAlternar?.(!abierto);
          }}
        >
          <Chevron size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className={styles.chevron} />
          <IndicadorDeEstado estado={estado} size={16} />
          <span className={styles.grupoNombre}>{titulo}</span>
          <span className={styles.conteo} aria-label={`${conteo} equipos`}>{conteo}</span>
        </button>
      </h3>
      <div id={contenidoId} hidden={!abierto} className={styles.grupoContenido}>
        {children}
      </div>
    </section>
  );
}
