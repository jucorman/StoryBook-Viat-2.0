import { useId, useMemo, useState, type ReactNode } from 'react';
import { ChevronRight, Clock, X } from 'lucide-react';
import { FilaDeActividad } from '../FilaDeActividad/FilaDeActividad';
import { Select } from '../Select/Select';
import { Tabs } from '../Tabs/Tabs';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import type { TipoEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import { PanelLateral, panelStyles } from '../_internal/PanelLateral';
import styles from './PanelHistorial.module.css';

/** Un cambio en el mapa: estado o movimiento de un equipo, o un evento. */
export interface RegistroHistorial {
  id: string;
  /** Hora HH:MM. Los registros se agrupan por hora en punto. */
  hora: string;
  /** Qué pasó: «Jumbo 09 quedó Estacionado». */
  texto: ReactNode;
  /** Dónde y quién: «Calle 14 · por J. Soto». */
  detalle?: ReactNode;
  /** Cambio de estado o movimiento de equipo: color del estado resultante. */
  estado?: EstadoEquipo;
  /** Evento: tipo (ícono y color de su categoría). */
  evento?: TipoEvento;
  /** Equipo involucrado, para el filtro por equipo: «Dumper DP12». */
  equipo?: string;
}

export type FiltroHistorial = 'todo' | 'equipos' | 'eventos';

export interface PeriodoHistorial {
  value: string;
  label: string;
}

export const periodosHistorial: PeriodoHistorial[] = [
  { value: 'turno', label: 'Este turno · 08:00 – ahora' },
  { value: '24h', label: 'Últimas 24 h' },
  { value: 'secuencia', label: 'Secuencia 7×7 · desde el miércoles 07:00' },
];

export interface PanelHistorialProps {
  /** Registros del período elegido, del más reciente al más antiguo. */
  registros: RegistroHistorial[];
  periodos?: PeriodoHistorial[];
  periodo?: string;
  onPeriodo?: (valor: string) => void;
  /** Pestaña inicial (Todo / Equipos / Eventos). */
  defaultFiltro?: FiltroHistorial;
  /**
   * Filtro por equipo (abierto desde «Ver historial» del Popover · Equipo).
   * Reemplaza las pestañas por el chip «Filtrado por …».
   */
  equipo?: string | null;
  onQuitarEquipo?: () => void;
  /** Aviso bajo el encabezado. */
  aviso?: ReactNode;
  /** Clic en una fila: centra el mapa en el equipo o evento. */
  onSeleccionar?: (registro: RegistroHistorial) => void;
  /** «Ver el mapa a otra hora»: abre la Línea de tiempo. */
  onVerOtraHora?: () => void;
  onCerrar?: () => void;
  className?: string;
}

const horaEnPunto = (hora: string) => `${hora.slice(0, 2)}:00`;

/**
 * Panel del ítem «Historial» del menú lateral: estados, movimientos y eventos del mapa,
 * agrupados por hora, el más reciente arriba. Sin notas ni comentarios por ahora.
 * Figma: `Panel Historial` (1532:455).
 */
export function PanelHistorial({
  registros,
  periodos = periodosHistorial,
  periodo,
  onPeriodo,
  defaultFiltro = 'todo',
  equipo = null,
  onQuitarEquipo,
  aviso = 'Los estados se reinician el miércoles a las 07:00 (secuencia 7×7).',
  onSeleccionar,
  onVerOtraHora,
  onCerrar,
  className,
}: PanelHistorialProps) {
  const id = useId();
  const [filtro, setFiltro] = useState<FiltroHistorial>(defaultFiltro);
  const [periodoInterno, setPeriodoInterno] = useState(periodos[0]?.value);
  const periodoActual = periodo ?? periodoInterno;

  const visibles = useMemo(() => {
    if (equipo) return registros.filter((r) => r.equipo === equipo);
    if (filtro === 'equipos') return registros.filter((r) => !r.evento);
    if (filtro === 'eventos') return registros.filter((r) => r.evento);
    return registros;
  }, [registros, filtro, equipo]);

  const grupos = useMemo(() => {
    const m = new Map<string, RegistroHistorial[]>();
    for (const r of visibles) {
      const h = horaEnPunto(r.hora);
      m.set(h, [...(m.get(h) ?? []), r]);
    }
    return [...m.entries()];
  }, [visibles]);

  return (
    <PanelLateral
      titulo="Historial"
      subtitulo={equipo ? `${equipo} · estados y movimientos` : 'Estados, movimientos y eventos'}
      onCerrar={onCerrar}
      className={className}
    >
      {aviso && <p className={panelStyles.ayuda}>{aviso}</p>}

      <button type="button" className={styles.otraHora} onClick={onVerOtraHora}>
        <Clock size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        <span className={styles.otraHoraTextos}>
          <span className={styles.otraHoraTitulo}>Ver el mapa a otra hora</span>
          <span className={styles.otraHoraAyuda}>Línea de tiempo · secuencia 7×7</span>
        </span>
        <ChevronRight size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
      </button>

      <Select
        aria-label="Período del historial"
        options={periodos}
        value={periodoActual}
        onChange={(v) => {
          setPeriodoInterno(v);
          onPeriodo?.(v);
        }}
      />

      {equipo ? (
        <div className={styles.filtroActivo}>
          <span className={panelStyles.ayuda}>Filtrado por</span>
          <span className={styles.chip}>
            {equipo}
            <button type="button" className={styles.quitar} onClick={onQuitarEquipo} aria-label={`Quitar filtro ${equipo}`}>
              <X size={12} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            </button>
          </span>
        </div>
      ) : (
        <Tabs
          className={styles.tabs}
          aria-label="Filtrar historial"
          value={filtro}
          onChange={(v) => setFiltro(v as FiltroHistorial)}
          items={[
            { value: 'todo', label: 'Todo' },
            { value: 'equipos', label: 'Equipos' },
            { value: 'eventos', label: 'Eventos' },
          ]}
        />
      )}

      <div className={styles.lista} aria-live="polite">
        {grupos.length === 0 && <p className={panelStyles.vacio}>No hay registros en este período.</p>}
        {grupos.map(([hora, items]) => (
          <section key={hora} className={styles.grupo} aria-labelledby={`${id}-${hora}`}>
            <h3 id={`${id}-${hora}`} className={styles.hora}>{hora}</h3>
            <ul className={styles.filas}>
              {items.map((r) => (
                <FilaDeActividad
                  key={r.id}
                  estado={r.estado}
                  evento={r.evento}
                  texto={r.texto}
                  detalle={r.detalle}
                  hora={r.hora}
                  onClick={onSeleccionar ? () => onSeleccionar(r) : undefined}
                  aria-label={typeof r.texto === 'string' ? `${r.texto}, ${r.hora}. Ver en el mapa` : undefined}
                />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PanelLateral>
  );
}
