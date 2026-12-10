import { useId, type DragEvent } from 'react';
import { FilaDeEvento } from '../FilaDeEvento/FilaDeEvento';
import { TarjetaDeEvento } from '../TarjetaDeEvento/TarjetaDeEvento';
import { Toggle } from '../Toggle/Toggle';
import type { TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import { Eyebrow, PanelLateral, panelStyles } from '../_internal/PanelLateral';
import styles from './PanelEventos.module.css';

export interface EventoEnCurso {
  id: string;
  tipo: TipoEvento;
  /** «Calle 7», «L3». */
  ubicacion: string;
  /** Motivo y horario: «Trabajos de fortificación · desde 06:10». */
  detalle?: string;
  /** Dato corto en mono: nivel «N41», sector o «hasta 07:00». */
  dato?: string;
}

export interface PanelEventosProps {
  enCurso: EventoEnCurso[];
  /** Sin permiso para modificar: solo la lista En curso. */
  soloLectura?: boolean;
  /** «Solo un tramo de la calle»: al soltar un bloqueo se elige desde qué zanja hasta cuál. */
  soloTramo?: boolean;
  onSoloTramo?: (activo: boolean) => void;
  /** Fila activada (clic, Enter o Espacio): el evento queda listo para soltar en una calle. */
  onElegirEvento?: (tipo: TipoEvento) => void;
  /** Inicio del arrastre de una fila hacia el mapa. */
  onArrastrarEvento?: (tipo: TipoEvento, e: DragEvent<HTMLButtonElement>) => void;
  /** «Mantención de líneas» abre su formulario en vez de arrastrarse. */
  onMantencion?: () => void;
  onAbrirEvento?: (evento: EventoEnCurso) => void;
  onCerrar?: () => void;
  className?: string;
}

const grupos: { titulo: string; categoria: 'restriction' | 'activity' | 'maintenance'; tipos: TipoEvento[] }[] = [
  { titulo: 'Restricciones de tránsito', categoria: 'restriction', tipos: ['bloqueo-por-trabajos', 'reduccion-secundaria'] },
  { titulo: 'Actividades en terreno', categoria: 'activity', tipos: ['inspeccion-de-seguridad', 'toma-de-muestra', 'caminata', 'acopio'] },
  { titulo: 'Mantención', categoria: 'maintenance', tipos: ['mantencion-de-linea'] },
];

/**
 * Panel del ítem «Eventos» del menú lateral: nuevos eventos agrupados por impacto
 * (arrastrables al mapa) y eventos en curso.
 * Figma: `Panel Eventos` (891:4900), v2.
 */
export function PanelEventos({
  enCurso,
  soloLectura = false,
  soloTramo = false,
  onSoloTramo,
  onElegirEvento,
  onArrastrarEvento,
  onMantencion,
  onAbrirEvento,
  onCerrar,
  className,
}: PanelEventosProps) {
  const id = useId();
  const activos = enCurso.length;
  const subtitulo = soloLectura
    ? `${activos} ${activos === 1 ? 'activo' : 'activos'} · solo lectura`
    : `${activos} ${activos === 1 ? 'activo' : 'activos'} en el mapa`;

  const listaEnCurso = (
    <section className={panelStyles.seccion} aria-labelledby={`${id}-encurso`}>
      <Eyebrow id={`${id}-encurso`}>En curso · {activos}</Eyebrow>
      {activos === 0 ? (
        <p className={panelStyles.vacio}>No hay eventos activos en el mapa.</p>
      ) : (
        <ul className={panelStyles.lista}>
          {enCurso.map((ev) => (
            <li key={ev.id}>
              <TarjetaDeEvento tipo={ev.tipo} ubicacion={ev.ubicacion} detalle={ev.detalle} dato={ev.dato} onClick={() => onAbrirEvento?.(ev)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  return (
    <PanelLateral titulo="Eventos" subtitulo={subtitulo} onCerrar={onCerrar} className={className}>
      {!soloLectura && (
        <>
          <section className={styles.nuevo} aria-labelledby={`${id}-nuevo`}>
            <div className={styles.cabecera}>
              <Eyebrow id={`${id}-nuevo`}>Nuevo evento</Eyebrow>
              <p className={panelStyles.ayuda}>Arrastra el evento a la calle donde ocurre.</p>
            </div>

            <div className={styles.tramo}>
              <span className={styles.tramoTextos}>
                <span id={`${id}-tramo`} className={styles.tramoLabel}>Solo un tramo de la calle</span>
                <span id={`${id}-tramo-ayuda`} className={panelStyles.ayuda}>Al soltar un bloqueo eliges desde qué zanja hasta cuál.</span>
              </span>
              <Toggle checked={soloTramo} onChange={onSoloTramo} aria-labelledby={`${id}-tramo`} aria-describedby={`${id}-tramo-ayuda`} />
            </div>

            {grupos.map((g) => (
              <div key={g.categoria} className={styles.grupo} role="group" aria-labelledby={`${id}-${g.categoria}`}>
                <h3 id={`${id}-${g.categoria}`} className={styles.grupoTitulo}>
                  <span className={`${styles.punto} ${styles[g.categoria]}`} aria-hidden="true" />
                  {g.titulo}
                </h3>
                {g.tipos.map((tipo) =>
                  tipo === 'mantencion-de-linea' ? (
                    <FilaDeEvento key={tipo} tipo={tipo} onClick={onMantencion} />
                  ) : (
                    <FilaDeEvento
                      key={tipo}
                      tipo={tipo}
                      draggable
                      onClick={() => onElegirEvento?.(tipo)}
                      onDragStart={(e) => {
                        e.dataTransfer.setData('text/plain', tipo);
                        e.dataTransfer.effectAllowed = 'copy';
                        onArrastrarEvento?.(tipo, e);
                      }}
                    />
                  ),
                )}
              </div>
            ))}
          </section>
          <div className={panelStyles.divisor} role="separator" />
        </>
      )}
      {listaEnCurso}
    </PanelLateral>
  );
}
