import { useId, useState, type ReactNode } from 'react';
import { AlertOctagon, AlertTriangle, ChevronDown, ChevronRight } from 'lucide-react';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import styles from './VistaGeneral.module.css';

export const nombreEstado: Record<EstadoEquipo, string> = {
  operativo: 'Operativo',
  estacionado: 'Estacionado',
  'fuera-de-servicio': 'Fuera de servicio',
  'sin-posicionar': 'Sin posicionar',
};

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/* ───────────── Tarjeta de estado (807:71) ───────────── */

export interface TarjetaDeEstadoProps {
  estado: EstadoEquipo;
  valor: number;
  /** Texto de la etiqueta; por defecto el nombre del estado. */
  etiqueta?: string;
  /** Marca la tarjeta como filtro activo del mapa. */
  activa?: boolean;
  onClick?: () => void;
  /** `grande`: la de la vista expandida (franja de color a la izquierda, número 48px). */
  tamano?: 'normal' | 'grande';
}

/**
 * Número + estado; cada tarjeta filtra el mapa. Alerta solo en Fuera de servicio (> 0) y
 * advertencia solo en Sin posicionar (> 0). Figma: `Tarjeta de estado` (807:71).
 */
export function TarjetaDeEstado({ estado, valor, etiqueta, activa, onClick, tamano = 'normal' }: TarjetaDeEstadoProps) {
  const alerta = estado === 'fuera-de-servicio' && valor > 0;
  const advertencia = estado === 'sin-posicionar' && valor > 0 && tamano === 'normal';
  const texto = etiqueta ?? nombreEstado[estado];
  return (
    <button
      type="button"
      className={cx(styles.tarjeta, tamano === 'grande' && styles.tarjetaGrande, alerta && styles.alerta, advertencia && styles.advertencia)}
      data-estado={estado}
      aria-pressed={activa}
      aria-label={`${valor} ${texto}. Filtrar el mapa`}
      onClick={onClick}
    >
      <span className={styles.valor}>{valor}</span>
      <span className={styles.etiqueta}>
        <IndicadorDeEstado estado={estado} size={12} />
        {texto}
      </span>
      {tamano === 'normal' && alerta && <AlertOctagon className={styles.iconoAlerta} size={20} strokeWidth={1.75} aria-hidden />}
      {advertencia && <AlertTriangle className={styles.iconoAdvertencia} size={20} strokeWidth={1.75} aria-hidden />}
    </button>
  );
}

/* ───────────── Fila de cambio (807:96) ───────────── */

export interface CambioDeEstado {
  id: string;
  equipo: string;
  estado: EstadoEquipo;
  /** «Calle 7 · por M. Rojas». */
  contexto: string;
  hora: string;
}

/** Equipo → nuevo estado + contexto + hora. Al hacer clic centra el mapa en el equipo. Figma: `Fila de cambio` (807:96). */
export function FilaDeCambio({ cambio, onClick }: { cambio: CambioDeEstado; onClick?: (c: CambioDeEstado) => void }) {
  return (
    <li>
      <button type="button" className={styles.filaCambio} onClick={() => onClick?.(cambio)}>
        <span className={styles.puntoWrap}><IndicadorDeEstado estado={cambio.estado} size={12} /></span>
        <span className={styles.textos}>
          <span className={styles.cambio}>{cambio.equipo} → {nombreEstado[cambio.estado]}</span>
          <span className={styles.contexto}>{cambio.contexto}</span>
        </span>
        <span className={styles.hora}>{cambio.hora}</span>
      </button>
    </li>
  );
}

/* ───────────── Fila colapsable (807:120) ───────────── */

export interface FilaColapsableProps {
  titulo: ReactNode;
  /** Segunda línea cuando está cerrada (solo conteos y lugar). */
  resumen?: ReactNode;
  defaultAbierta?: boolean;
  abierta?: boolean;
  onAlternar?: (abierta: boolean) => void;
  children: ReactNode;
}

/**
 * Sección secundaria plegable. Cerrada: título + resumen. Abierta: oculta el resumen y muestra el contenido.
 * `<button aria-expanded>` + región `aria-controls`. Figma: `Fila colapsable` (807:120).
 */
export function FilaColapsable({ titulo, resumen, defaultAbierta = false, abierta: abiertaProp, onAlternar, children }: FilaColapsableProps) {
  const [interna, setInterna] = useState(defaultAbierta);
  const abierta = abiertaProp ?? interna;
  const id = useId();
  const Chevron = abierta ? ChevronDown : ChevronRight;
  return (
    <div className={styles.colapsable}>
      <button
        type="button"
        className={styles.cabecera}
        aria-expanded={abierta}
        aria-controls={id}
        onClick={() => { setInterna(!abierta); onAlternar?.(!abierta); }}
      >
        <span className={styles.chevronWrap}><Chevron size={16} strokeWidth={1.5} aria-hidden /></span>
        <span className={styles.textos}>
          <span className={styles.tituloFila}>{titulo}</span>
          {!abierta && resumen && <span className={styles.contexto}>{resumen}</span>}
        </span>
      </button>
      <div id={id} className={styles.contenido} hidden={!abierta}>{children}</div>
    </div>
  );
}

/* ───────────── Fila de barra (839:655) ───────────── */

export interface SectorResumen {
  sector: string;
  operativo: number;
  estacionado: number;
  fueraDeServicio: number;
  /** Muestra la etiqueta «Rev.» (sector en revisión). */
  enRevision?: boolean;
}

const segmentos: { clave: 'operativo' | 'estacionado' | 'fueraDeServicio'; estado: EstadoEquipo }[] = [
  { clave: 'operativo', estado: 'operativo' },
  { clave: 'estacionado', estado: 'estacionado' },
  { clave: 'fueraDeServicio', estado: 'fuera-de-servicio' },
];

/**
 * Barra al 100% de un sector. Al pasar sobre un segmento, los demás bajan a 30% y aparece un tooltip
 * con estado, cantidad y %. Figma: `Fila de barra` (839:655).
 */
export function FilaDeBarra({ datos, onClick }: { datos: SectorResumen; onClick?: (sector: string) => void }) {
  const [hover, setHover] = useState<EstadoEquipo | null>(null);
  const total = datos.operativo + datos.estacionado + datos.fueraDeServicio;
  const pct = total ? Math.round((datos.operativo / total) * 100) : 0;
  return (
    <div className={styles.filaBarra}>
      <div className={styles.barraEncabezado}>
        <span className={styles.sector}>{datos.sector}</span>
        {datos.enRevision && <span className={styles.rev}>Rev.</span>}
        <span className={styles.espacio} />
        {datos.fueraDeServicio > 0 && (
          <span className={styles.fs} aria-label={`${datos.fueraDeServicio} fuera de servicio`}>
            <IndicadorDeEstado estado="fuera-de-servicio" size={16} />
            {datos.fueraDeServicio}
          </span>
        )}
        <span className={styles.porcentaje}>{pct}% operando</span>
        <span className={styles.contexto}>· {total} eq.</span>
      </div>
      <div
        className={styles.barra}
        role={onClick ? 'button' : 'img'}
        tabIndex={onClick ? 0 : undefined}
        onClick={() => onClick?.(datos.sector)}
        onKeyDown={(e) => { if (onClick && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onClick(datos.sector); } }}
        aria-label={`${datos.sector}: ${datos.operativo} operativos, ${datos.estacionado} estacionados, ${datos.fueraDeServicio} fuera de servicio`}
        onMouseLeave={() => setHover(null)}
      >
        {segmentos.map(({ clave, estado }) => {
          const n = datos[clave];
          if (!n) return null;
          const p = Math.round((n / total) * 100);
          return (
            <span
              key={clave}
              className={styles.segmento}
              data-estado={estado}
              style={{ flexGrow: n, opacity: hover && hover !== estado ? 0.3 : 1 }}
              onMouseEnter={() => setHover(estado)}
            >
              {hover === estado && (
                <span className={styles.tooltip} role="tooltip">{nombreEstado[estado]} · {n} · {p}%</span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── Matriz sector × estado (837:392) ───────────── */

/**
 * Filas = sectores; columnas = estados + Total. Solo Fuera de servicio > 0 lleva fondo de alerta;
 * los ceros van en gris. Sin posicionar no tiene sector y no aparece. Figma: `Matriz sector × estado` (837:392).
 */
export function MatrizSectorEstado({ sectores, onCelda }: { sectores: SectorResumen[]; onCelda?: (sector: string, estado: EstadoEquipo) => void }) {
  return (
    <table className={styles.matriz}>
      <thead>
        <tr>
          <th scope="col"><span className={styles.oculto}>Sector</span></th>
          {segmentos.map(({ estado }) => (
            <th key={estado} scope="col" aria-label={nombreEstado[estado]}><IndicadorDeEstado estado={estado} size={16} /></th>
          ))}
          <th scope="col" className={styles.totalTh}>Total</th>
        </tr>
      </thead>
      <tbody>
        {sectores.map((s) => (
          <tr key={s.sector}>
            <th scope="row">
              {s.sector}
              {s.enRevision && <span className={styles.rev}>Rev.</span>}
            </th>
            {segmentos.map(({ clave, estado }) => {
              const n = s[clave];
              const alerta = estado === 'fuera-de-servicio' && n > 0;
              return (
                <td key={clave}>
                  {n === 0 ? (
                    <span className={styles.cero}>0</span>
                  ) : (
                    <button type="button" className={cx(styles.celda, alerta && styles.celdaAlerta)} onClick={() => onCelda?.(s.sector, estado)} aria-label={`${s.sector}, ${n} ${nombreEstado[estado]}`}>
                      {n}
                    </button>
                  )}
                </td>
              );
            })}
            <td className={styles.total}>{s.operativo + s.estacionado + s.fueraDeServicio}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
