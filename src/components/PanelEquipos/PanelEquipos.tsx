import { useId, useMemo, useState, type DragEvent } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { IconButton } from '../IconButton/IconButton';
import { FilaDeEquipo } from '../FilaDeEquipo/FilaDeEquipo';
import type { TipoEquipo } from '../IconoEquipo/IconoEquipo';
import type { EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { GrupoDeEquipos } from './GrupoDeEquipos';
import styles from './PanelEquipos.module.css';

export interface EquipoPanel {
  id: string;
  nombre: string;
  tipo: TipoEquipo;
  estado: EstadoEquipo;
  /** «Calle 14 · por ti». Solo para equipos posicionados. */
  detalle?: string;
  sector?: string;
  notificacion?: number | 'alerta';
}

export type FasePanel = 'puesta-en-marcha' | 'turno-en-curso';

export interface PanelEquiposProps {
  equipos: EquipoPanel[];
  /**
   * Puesta en marcha: Sin posicionar abierto y primero. Turno en curso: F/S → Operativos →
   * Estacionados; Sin posicionar compacto al final. Por defecto se elige sola:
   * Puesta en marcha si más del 25% está sin posicionar (regla sugerida, por validar).
   */
  fase?: FasePanel;
  /** Sin permiso para modificar: sin arrastre ni «Cambiar operador». */
  soloLectura?: boolean;
  /** Esqueleto con pulso mientras llegan los datos. */
  cargando?: boolean;
  /** Filas visibles en Sin posicionar antes de «Ver más». */
  maxSinPosicionar?: number;
  /** id del equipo seleccionado (fila activa). */
  equipoActivo?: string | null;
  onSeleccionar?: (equipo: EquipoPanel) => void;
  onCambiarOperador?: (equipo: EquipoPanel) => void;
  /** Inicio del arrastre de un equipo sin posicionar hacia el mapa. */
  onArrastrar?: (equipo: EquipoPanel, e: DragEvent<HTMLDivElement>) => void;
  onCerrar?: () => void;
  className?: string;
}

const titulos: Record<EstadoEquipo, string> = {
  'fuera-de-servicio': 'Fuera de servicio',
  operativo: 'Operativos',
  estacionado: 'Estacionados',
  'sin-posicionar': 'Sin posicionar',
};

export function fasePorDefecto(equipos: EquipoPanel[]): FasePanel {
  const sin = equipos.filter((e) => e.estado === 'sin-posicionar').length;
  return equipos.length > 0 && sin / equipos.length > 0.25 ? 'puesta-en-marcha' : 'turno-en-curso';
}

/**
 * Panel lateral con todos los equipos del turno agrupados por estado.
 * Figma: `Panel Equipos` (917:1274) y `Panel Equipos · Cargando` (1842:5730).
 */
export function PanelEquipos({
  equipos,
  fase: faseProp,
  soloLectura = false,
  cargando = false,
  maxSinPosicionar = 5,
  equipoActivo = null,
  onSeleccionar,
  onCambiarOperador,
  onArrastrar,
  onCerrar,
  className,
}: PanelEquiposProps) {
  const fase = faseProp ?? fasePorDefecto(equipos);
  const puesta = fase === 'puesta-en-marcha';
  const [filtro, setFiltro] = useState('');
  const [verTodos, setVerTodos] = useState(false);
  const tituloId = useId();

  const porEstado = useMemo(() => {
    const m: Record<EstadoEquipo, EquipoPanel[]> = { 'fuera-de-servicio': [], operativo: [], estacionado: [], 'sin-posicionar': [] };
    equipos.forEach((e) => m[e.estado].push(e));
    return m;
  }, [equipos]);

  const posicionados = equipos.length - porEstado['sin-posicionar'].length;
  const subtitulo = `${posicionados} de ${equipos.length} en el mapa${soloLectura ? ' · solo lectura' : ''}`;

  const filaLista = (e: EquipoPanel) => (
    <FilaDeEquipo
      key={e.id}
      nombre={e.nombre}
      tipo={e.tipo}
      estado={e.estado}
      detalle={e.detalle}
      sector={e.sector}
      notificacion={e.notificacion}
      activa={e.id === equipoActivo}
      onClick={() => onSeleccionar?.(e)}
      onCambiarOperador={!soloLectura && e.estado === 'operativo' && onCambiarOperador ? () => onCambiarOperador(e) : undefined}
    />
  );

  const grupo = (estado: Exclude<EstadoEquipo, 'sin-posicionar'>, defaultAbierto: boolean) => (
    <GrupoDeEquipos key={estado} estado={estado} titulo={titulos[estado]} conteo={porEstado[estado].length} defaultAbierto={defaultAbierto}>
      <div className={styles.filas}>{porEstado[estado].map(filaLista)}</div>
    </GrupoDeEquipos>
  );

  const sinPosicionar = porEstado['sin-posicionar'];
  const q = filtro.trim().toLowerCase();
  const filtrados = q ? sinPosicionar.filter((e) => e.nombre.toLowerCase().includes(q) || e.id.toLowerCase().includes(q)) : sinPosicionar;
  const visibles = verTodos || q ? filtrados : filtrados.slice(0, maxSinPosicionar);
  const ocultos = filtrados.length - visibles.length;

  const grupoSinPosicionar = (
    <GrupoDeEquipos
      key="sin-posicionar"
      estado="sin-posicionar"
      titulo={titulos['sin-posicionar']}
      conteo={sinPosicionar.length}
      defaultAbierto={puesta}
    >
      {soloLectura ? (
        <div className={styles.filas}>{sinPosicionar.map(filaLista)}</div>
      ) : (
        <div className={styles.sinPosicionar}>
          <p className={styles.instruccion}>Arrastra cada equipo a su calle en el mapa o búscalo.</p>
          <div className={styles.buscar}>
            <input
              type="search"
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              placeholder="Buscar equipos"
              aria-label="Buscar equipos sin posicionar"
            />
            {filtro ? (
              <button type="button" className={styles.limpiar} onClick={() => setFiltro('')} aria-label="Limpiar búsqueda">
                <X size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              </button>
            ) : (
              <Search size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className={styles.lupa} />
            )}
          </div>
          <div className={styles.zona}>
            {visibles.length === 0 ? (
              <p className={styles.vacio}>{q ? `Ningún equipo sin posicionar coincide con «${filtro}».` : 'Todos los equipos están en el mapa.'}</p>
            ) : (
              visibles.map((e) => (
                <FilaDeEquipo
                  key={e.id}
                  fila="arrastrable"
                  nombre={e.nombre}
                  tipo={e.tipo}
                  estado={e.estado}
                  activa={e.id === equipoActivo}
                  onClick={() => onSeleccionar?.(e)}
                  onDragStart={(ev) => {
                    ev.dataTransfer.setData('text/plain', e.id);
                    ev.dataTransfer.effectAllowed = 'move';
                    onArrastrar?.(e, ev);
                  }}
                />
              ))
            )}
          </div>
          {ocultos > 0 && (
            <button type="button" className={styles.verMas} onClick={() => setVerTodos(true)}>
              Ver los {filtrados.length} equipos
              <ChevronDown size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
            </button>
          )}
        </div>
      )}
    </GrupoDeEquipos>
  );

  return (
    <aside className={[styles.panel, className].filter(Boolean).join(' ')} aria-labelledby={tituloId} aria-busy={cargando || undefined}>
      <header className={styles.encabezado}>
        <div className={styles.titulos}>
          <h2 id={tituloId} className={styles.titulo}>Equipos</h2>
          {!cargando && <p className={styles.subtitulo}>{subtitulo}</p>}
          {cargando && <span className={[styles.hueso, styles.huesoSub].join(' ')} />}
        </div>
        {onCerrar && <IconButton icon={X} label="Cerrar panel Equipos" onClick={onCerrar} />}
      </header>

      {cargando ? (
        <Esqueleto />
      ) : puesta ? (
        <>
          {grupoSinPosicionar}
          {grupo('fuera-de-servicio', false)}
          {grupo('operativo', false)}
          {grupo('estacionado', false)}
        </>
      ) : (
        <>
          {grupo('fuera-de-servicio', porEstado['fuera-de-servicio'].length > 0)}
          {grupo('operativo', false)}
          {grupo('estacionado', false)}
          {grupoSinPosicionar}
        </>
      )}
    </aside>
  );
}

/** Panel Equipos · Cargando: grupos y filas en gris con pulso. */
function Esqueleto() {
  return (
    <div className={styles.esqueleto} aria-hidden="true">
      {[2, 4, 0, 4].map((filas, g) => (
        <div key={g} className={styles.esqueletoGrupo}>
          <div className={styles.esqueletoFila}>
            <span className={[styles.hueso, styles.huesoPunto].join(' ')} />
            <span className={[styles.hueso, styles.huesoPunto].join(' ')} />
            <span className={styles.hueso} style={{ width: '45%' }} />
            <span className={styles.hueso} style={{ width: 12, marginLeft: 'auto' }} />
          </div>
          {Array.from({ length: filas }, (_, i) => (
            <div key={i} className={styles.esqueletoFila} style={{ paddingLeft: 8 }}>
              <span className={[styles.hueso, styles.huesoPunto].join(' ')} style={{ width: 6, height: 6 }} />
              <span className={styles.hueso} style={{ width: 18, height: 14 }} />
              <span style={{ display: 'grid', gap: 4, flex: 1 }}>
                <span className={styles.hueso} style={{ width: '55%' }} />
                <span className={styles.hueso} style={{ width: '75%', height: 8 }} />
              </span>
              <span className={styles.hueso} style={{ width: 24 }} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
