import { useMemo, useState, type ReactNode } from 'react';
import { Topbar } from '../components/Topbar/Topbar';
import { MenuLateral } from '../components/MenuLateral/MenuLateral';
import { Mapa, type ElementoEnMapa } from '../components/Mapa/Mapa';
import { MarcadorDeEquipo, MarcadorDeEvento, prefijoEquipo } from '../components/Mapa/Marcadores';
import { LeyendaDeEstados } from '../components/LeyendaDeEstados/LeyendaDeEstados';
import { ControlDeCapas, type GrupoDeCapas } from '../components/ControlDeCapas/ControlDeCapas';
import { Taller } from '../components/Taller/Taller';
import { ZonaDeServicio } from '../components/Taller/ZonaDeServicio';
import { PanelEquipos, type EquipoPanel } from '../components/PanelEquipos/PanelEquipos';
import { PanelEventos, type EventoEnCurso } from '../components/PanelEventos/PanelEventos';
import { PanelTurno, type NotaTurno } from '../components/PanelTurno/PanelTurno';
import { PanelHistorial, type RegistroHistorial } from '../components/PanelHistorial/PanelHistorial';
import { PanelVistaGeneral } from '../components/VistaGeneral/PanelVistaGeneral';
import * as d from '../components/VistaGeneral/datos';
import { PopoverElegirEstado, type EleccionEstado } from '../components/PopoverElegirEstado/PopoverElegirEstado';
import { PopoverTramo } from '../components/PopoverTramo/PopoverTramo';
import { BandaModoHistorico, MarcoModoHistorico, SelectorDeMomento, type AtajoMomento } from '../components/ModoHistorico/ModoHistorico';
import type { EstadoEquipo } from '../components/Buscador/IndicadorDeEstado';
import type { TipoEquipo } from '../components/IconoEquipo/IconoEquipo';
import type { TipoEvento } from '../components/EncabezadoDeEvento/EncabezadoDeEvento';
import styles from './UnTurnoEnVIAT.module.css';

/* ───────────── Datos del turno ───────────── */

interface EquipoTurno extends EquipoPanel {
  codigo: string;
  /** Posición en el plano (1100×639) si está en el mapa. */
  x?: number;
  y?: number;
}

const base: { tipo: TipoEquipo; n: string; estado: EstadoEquipo; x?: number; y?: number; detalle?: string; sector?: string; notificacion?: number | 'alerta' }[] = [
  { tipo: 'dumper', n: '004', estado: 'fuera-de-servicio', x: 885, y: 300, detalle: 'Calle 12 · por L. Gómez', sector: 'Sur', notificacion: 'alerta' },
  { tipo: 'jumbo', n: '009', estado: 'fuera-de-servicio', detalle: 'Calle 14 · por ti', sector: 'MB S2' },
  { tipo: 'dumper', n: '012', estado: 'operativo', x: 400, y: 285, detalle: 'Calle 9 · por A. Noa', sector: 'Norte', notificacion: 2 },
  { tipo: 'dumper', n: '018', estado: 'operativo', x: 345, y: 310, detalle: 'Calle 15 · por J. Sánchez', sector: 'Norte' },
  { tipo: 'dumper', n: '031', estado: 'estacionado', x: 540, y: 375, detalle: 'Calle 5 · por P. Martínez', sector: 'Norte' },
  { tipo: 'jumbo', n: '014', estado: 'operativo', x: 685, y: 430, detalle: 'Calle 22 · por J. Soto', sector: 'Sur' },
  { tipo: 'jumbo', n: '002', estado: 'operativo', x: 885, y: 450, detalle: 'Calle 30 · por L. Gómez', sector: 'Sur' },
  { tipo: 'lhd', n: '018', estado: 'fuera-de-servicio', detalle: 'Panel Central · por P. Martínez', sector: 'Oeste' },
  { tipo: 'dumper', n: '020', estado: 'sin-posicionar' },
  { tipo: 'dumper', n: '025', estado: 'sin-posicionar' },
  { tipo: 'lhd', n: '007', estado: 'sin-posicionar' },
];

const nombreTipo: Record<TipoEquipo, string> = { dumper: 'Dumper', jumbo: 'Jumbo', lhd: 'LH' };

const flotaInicial: EquipoTurno[] = base.map((e) => ({
  id: `${e.tipo}-${e.n}`,
  nombre: `${nombreTipo[e.tipo]} ${e.n}`,
  codigo: `${prefijoEquipo[e.tipo]} ${e.n}`,
  tipo: e.tipo,
  estado: e.estado,
  x: e.x,
  y: e.y,
  detalle: e.detalle,
  sector: e.sector,
  notificacion: e.notificacion,
}));

const notasIniciales: NotaTurno[] = [
  { id: 'n1', autor: 'J. Soto', hora: 'ayer 19:30', estado: 'fijada', texto: 'Calle 9 cerrada hasta nuevo aviso por inestabilidad del techo. No ingresar equipos.' },
  { id: 'n2', autor: 'M. Rojas', hora: '06:40', estado: 'reciente', pie: 'Expira en 18 h', texto: 'DP 004 con falla hidráulica: mantención llega 08:00. No asignar Jumbo 002 a Calle 9.' },
  { id: 'n3', autor: 'P. Díaz', hora: 'ayer 13:10', estado: 'por-expirar', pie: 'Expira en 30 min', texto: 'Revisar presión de neumáticos del Dumper 018 antes de salir.' },
];

const eventosIniciales: EventoEnCurso[] = [
  { id: 'e1', tipo: 'caminata', ubicacion: 'Calle 14', detalle: 'Inspección de fortificación · desde 06:10', dato: 'N41' },
  { id: 'e2', tipo: 'mantencion-de-linea', ubicacion: 'L3', detalle: 'Línea completa', dato: 'hasta 16:00' },
];

const registrosIniciales: RegistroHistorial[] = [
  { id: 'r1', hora: '14:05', estado: 'operativo', equipo: 'Jumbo 014', texto: 'Jumbo 014 posicionado en Calle 22', detalle: 'Operativo · por J. Soto' },
  { id: 'r2', hora: '13:05', estado: 'fuera-de-servicio', equipo: 'Dumper 004', texto: 'Dumper 004 quedó Fuera de servicio', detalle: 'Calle 12 · por M. Rojas' },
  { id: 'r3', hora: '12:02', estado: 'operativo', equipo: 'Dumper 012', texto: 'Dumper 012 movido a Calle 9', detalle: 'Desde Calle 14 · por J. Soto' },
  { id: 'r4', hora: '09:15', evento: 'mantencion-de-linea', texto: 'Mantención de línea en L3', detalle: 'Línea completa · por M. Rojas' },
  { id: 'r5', hora: '08:10', estado: 'estacionado', equipo: 'Dumper 031', texto: 'Dumper 031 quedó Estacionado', detalle: 'Calle 5 · por P. Díaz' },
];

const capas: GrupoDeCapas[] = [
  { titulo: 'Operación', capas: [{ id: 'equipos', label: 'Equipos', activa: true }, { id: 'eventos', label: 'Eventos', activa: true }] },
  { titulo: 'Mina', capas: [{ id: 'calles', label: 'Nombres de calles', activa: true }, { id: 'zonas', label: 'Zonas fuera de calle', activa: true }] },
];

const atajos: AtajoMomento[] = [
  { id: 'inicio', etiqueta: 'Inicio del turno', cuando: 'hoy 08:00', valor: '2026-11-12T08:00' },
  { id: '2h', etiqueta: 'Hace 2 horas', cuando: 'hoy 12:32', valor: '2026-11-12T12:32' },
  { id: 'secuencia', etiqueta: 'Inicio de la secuencia 7×7', cuando: 'miér 11 nov 07:00', valor: '2026-11-11T07:00' },
];

const zonas = ['Chancado', 'Trasvasije', 'Hundimiento', 'Ventilación', 'M3', 'Taller patio 40'];

/** Dónde se suelta un equipo o evento cuando se arrastra al mapa (punto libre de calle). */
const PUNTO_EQUIPO = { x: 470, y: 330, calle: 'Calle 11' };
const PUNTO_BLOQUEO = { x: 610, y: 300, calle: 'Calle 7' };

/* ───────────── Pasos del recorrido (pista) ───────────── */

type Panel = 'equipos' | 'eventos' | 'turno' | 'resumen' | 'historial' | null;

const pasos = [
  { titulo: '1 · Inicio del turno', pista: 'Haz clic en «Turno» en el menú lateral' },
  { titulo: '2 · Puesta en marcha', pista: 'Abre «Equipos» y arrastra Dumper 020 al mapa' },
  { titulo: '3 · Durante el turno', pista: 'Registra un bloqueo: arrastra «Bloqueo» desde «Eventos»' },
  { titulo: '4 · Seguimiento', pista: 'Abre «Resumen» y filtra Fuera de servicio' },
  { titulo: '5 · Revisar lo que pasó', pista: 'En «Historial», elige «Ver el mapa a otra hora»' },
  { titulo: '6 · Entregar el turno', pista: 'En «Turno», escribe una nota y fíjala con el candado' },
  { titulo: 'Turno entregado', pista: 'Listo. Recorre la interfaz libremente' },
];

const formatearMomento = (v: string) => {
  const f = new Date(v);
  const dia = f.toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\.|,/g, '');
  return `${dia} · ${f.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', hour12: false })}`;
};

export interface UnTurnoEnVIATProps {
  /** Panel abierto al iniciar. */
  panelInicial?: Panel;
  /** Muestra la pista del recorrido abajo a la derecha. */
  conPista?: boolean;
}

/**
 * Pantalla completa del demo «Un turno en VIAT» (Figma: página 1621:10): Topbar + Menú lateral +
 * panel + mapa con marcadores, zonas fuera de calle, leyenda y capas. Todo es interactivo y la
 * pista guía el recorrido de un coordinador: recibir el turno, posicionar equipos, registrar un
 * bloqueo, hacer seguimiento, revisar el historial y entregar el turno.
 */
export function UnTurnoEnVIAT({ panelInicial = null, conPista = true }: UnTurnoEnVIATProps) {
  const [panel, setPanel] = useState<Panel>(panelInicial);
  const [paso, setPaso] = useState(0);
  const [flota, setFlota] = useState(flotaInicial);
  const [notas, setNotas] = useState(notasIniciales);
  const [eventos, setEventos] = useState(eventosIniciales);
  const [registros, setRegistros] = useState(registrosIniciales);
  const [bloqueos, setBloqueos] = useState<{ id: string; x: number; y: number }[]>([]);
  const [soltado, setSoltado] = useState<EquipoTurno | null>(null);
  const [tramo, setTramo] = useState(false);
  const [filtro, setFiltro] = useState<EstadoEquipo | null>(null);
  const [selector, setSelector] = useState(false);
  const [momento, setMomento] = useState<string | null>(null);
  const [activo, setActivo] = useState<string | null>(null);
  const [turnoNuevo, setTurnoNuevo] = useState(true);

  const avanzar = (desde: number) => setPaso((p) => (p === desde ? p + 1 : p));
  const registrar = (r: Omit<RegistroHistorial, 'id' | 'hora'>) => setRegistros((rs) => [{ ...r, id: `r${rs.length + 1}`, hora: '14:3' + rs.length }, ...rs]);

  const conteo = useMemo(() => {
    const c = { 'fuera-de-servicio': 0, estacionado: 0, operativo: 0, 'sin-posicionar': 0 } as Record<EstadoEquipo, number>;
    flota.forEach((e) => c[e.estado]++);
    return c;
  }, [flota]);

  const abrirPanel = (id: string) => {
    const nuevo = (panel === id ? null : id) as Panel;
    setPanel(nuevo);
    if (nuevo === 'turno') { setTurnoNuevo(false); avanzar(0); }
    if (nuevo === 'equipos' && paso === 0) setPaso(1);
  };

  /* Soltar un equipo sobre el mapa → Popover · Elegir estado */
  const soltarEquipo = (id: string) => {
    const e = flota.find((f) => f.id === id);
    if (e && !soltado && !momento) setSoltado(e);
  };
  const elegirEstado = (eleccion: EleccionEstado) => {
    if (!soltado) return;
    const estado = (eleccion === 'mantener' ? soltado.estado : eleccion) as EstadoEquipo;
    setFlota((fs) => fs.map((f) => (f.id === soltado.id ? { ...f, estado, x: PUNTO_EQUIPO.x, y: PUNTO_EQUIPO.y, detalle: `${PUNTO_EQUIPO.calle} · por ti`, sector: 'Norte' } : f)));
    registrar({ estado, equipo: soltado.nombre, texto: `${soltado.nombre} posicionado en ${PUNTO_EQUIPO.calle}`, detalle: 'por ti' });
    setActivo(soltado.id);
    setSoltado(null);
    avanzar(1);
  };

  /* Soltar «Bloqueo por trabajos» → Popover · Tramo */
  const soltarEvento = (tipo: TipoEvento) => {
    if (momento) return;
    if (tipo === 'bloqueo-por-trabajos' || tipo === 'reduccion-secundaria') setTramo(true);
  };
  const confirmarTramo = ([a, b]: [number, number]) => {
    setBloqueos((bs) => [...bs, { id: `b${bs.length}`, x: PUNTO_BLOQUEO.x, y: PUNTO_BLOQUEO.y }]);
    setEventos((es) => [{ id: `e${es.length + 10}`, tipo: 'bloqueo-por-trabajos', ubicacion: PUNTO_BLOQUEO.calle, detalle: `Tramo Z${a}–Z${b} · desde 14:3${es.length}`, dato: 'N41' }, ...es]);
    registrar({ evento: 'bloqueo-por-trabajos', texto: `Bloqueo creado en ${PUNTO_BLOQUEO.calle}`, detalle: `Tramo Z${a}–Z${b} · por ti` });
    setTramo(false);
    avanzar(2);
  };

  const enMapa = flota.filter((e) => e.x !== undefined && (!filtro || e.estado === filtro));
  const elementos: ElementoEnMapa[] = [
    ...enMapa.map((e) => ({
      id: e.id,
      x: e.x!,
      y: e.y!,
      contenido: (
        <MarcadorDeEquipo
          tipo={e.tipo}
          estado={e.estado}
          codigo={e.codigo}
          notificacion={e.notificacion}
          className={activo === e.id ? styles.marcadorActivo : undefined}
          onClick={() => { setActivo(e.id); setPanel('equipos'); }}
        />
      ),
    })),
    ...(filtro ? [] : bloqueos.map((b) => ({ id: b.id, x: b.x, y: b.y, contenido: <MarcadorDeEvento tipo="bloqueo-por-trabajos" /> }))),
  ];

  const enTaller = flota.filter((e) => e.estado === 'fuera-de-servicio' && e.x === undefined);

  let contenidoPanel: ReactNode = null;
  if (panel === 'equipos') {
    contenidoPanel = (
      <PanelEquipos
        equipos={flota}
        equipoActivo={activo}
        soloLectura={!!momento}
        onSeleccionar={(e) => setActivo(e.id)}
        onArrastrar={(e, ev) => ev.dataTransfer.setData('text/plain', `equipo:${e.id}`)}
        onCambiarOperador={() => undefined}
        onCerrar={() => setPanel(null)}
      />
    );
  } else if (panel === 'eventos') {
    contenidoPanel = (
      <PanelEventos
        enCurso={eventos}
        soloLectura={!!momento}
        onElegirEvento={soltarEvento}
        onArrastrarEvento={(t, ev) => ev.dataTransfer.setData('text/plain', `evento:${t}`)}
        onCerrar={() => setPanel(null)}
      />
    );
  } else if (panel === 'turno') {
    contenidoPanel = (
      <PanelTurno
        turno="Turno A · 08:00–20:00 · Coordinador J. Cortés"
        notas={notas}
        permiso={momento ? 'solo-lectura' : 'coordinador'}
        onPublicar={({ texto, fijada }) => {
          setNotas((ns) => [{ id: `n${ns.length + 1}`, autor: 'J. Cortés', hora: '19:50', estado: fijada ? 'fijada' : 'reciente', pie: fijada ? undefined : 'Expira en 24 h', texto }, ...ns]);
          if (fijada) avanzar(5);
        }}
        onAlternarFijada={(n) => setNotas((ns) => ns.map((x) => (x.id === n.id ? { ...x, estado: x.estado === 'fijada' ? 'reciente' : 'fijada' } : x)))}
        onCerrar={() => setPanel(null)}
      />
    );
  } else if (panel === 'resumen') {
    contenidoPanel = (
      <PanelVistaGeneral
        subtitulo="Norte · Turno A · Actualizado 14:32"
        conteos={conteo}
        filtro={filtro}
        onFiltrar={(e) => { setFiltro((f) => (f === e ? null : e)); if (e === 'fuera-de-servicio') avanzar(3); }}
        atencion={d.atencionPanel}
        cambios={d.cambios.slice(0, 3)}
        totalCambios={5}
        sectores={d.sectores}
        lineas={d.lineas}
        restricciones={d.restricciones}
        tipos={d.tipos}
        onCerrar={() => setPanel(null)}
      />
    );
  } else if (panel === 'historial') {
    contenidoPanel = (
      <PanelHistorial
        registros={registros}
        onVerOtraHora={() => setSelector(true)}
        onSeleccionar={(r) => { const e = flota.find((f) => f.nombre === r.equipo); if (e) setActivo(e.id); }}
        onCerrar={() => setPanel(null)}
      />
    );
  }

  const onDropMapa = (ev: React.DragEvent) => {
    ev.preventDefault();
    const [clase, id] = ev.dataTransfer.getData('text/plain').split(':');
    if (clase === 'equipo') soltarEquipo(id);
    if (clase === 'evento') soltarEvento(id as TipoEvento);
  };

  const pasoActual = pasos[Math.min(paso, pasos.length - 1)];

  return (
    <div className={styles.pantalla}>
      <Topbar
        iniciales="JC"
        usuario="Juan Cortés"
        actualizado="14:32"
        nivel={{ sectores: [{ id: 'norte', nombre: 'Norte' }, { id: 'sur', nombre: 'Sur' }], valor: 'norte', onCambiar: () => undefined }}
        buscador={{ equipos: flota.map((e) => ({ id: e.id, nombre: e.nombre, estado: e.estado, calle: e.detalle?.split(' · ')[0] ?? 'Sin posicionar', sector: e.sector ?? '—' })), sectorActual: 'Norte', onSelect: (e) => setActivo(e.id) }}
      />
      <div className={styles.cuerpo}>
        <div className={styles.rail}>
          <MenuLateral activo={panel} onSeleccionar={abrirPanel} />
          {turnoNuevo && <span className={styles.avisoTurno} aria-label="Notas nuevas en Turno" />}
        </div>
        {contenidoPanel && <div className={styles.panel}>{contenidoPanel}</div>}

        <main className={styles.mapa} onDragOver={(e) => e.preventDefault()} onDrop={onDropMapa}>
          <MarcoModoHistorico
            activo={!!momento}
            banda={momento && <BandaModoHistorico momento={formatearMomento(momento)} onVolver={() => setMomento(null)} />}
          >
            <Mapa elementos={elementos} alto="100%" soloLectura={!!momento} label="Mapa del nivel de acarreo Norte">
              <div className={styles.zonas}>
                <Taller nombre="Taller de superficie" ancho={320} equipos={enTaller.map((e) => ({ id: e.id, tipo: e.tipo, estado: e.estado, codigo: e.codigo.replace(' ', ''), desde: 'hace 2 h' }))} onSeleccionarEquipo={(e) => setActivo(e.id)} />
                <div className={styles.grillaZonas}>
                  {zonas.map((z) => <ZonaDeServicio key={z} nombre={z} equipos={[]} />)}
                </div>
              </div>
              <div className={styles.leyenda}>
                <LeyendaDeEstados fueraDeServicio={conteo['fuera-de-servicio']} estacionados={conteo.estacionado} operativos={conteo.operativo} mostrarNota defaultEsquina="top-right" />
              </div>
              <div className={styles.capas}>
                <ControlDeCapas grupos={capas} />
              </div>
            </Mapa>
          </MarcoModoHistorico>

          {soltado && (
            <div className={styles.popover} style={{ left: 'calc(42.7% + 28px)', top: '36%' }}>
              <PopoverElegirEstado equipo={soltado.nombre} ruta={`Soltado en ${PUNTO_EQUIPO.calle}`} onElegir={elegirEstado} onCancel={() => setSoltado(null)} punta="left" />
            </div>
          )}
          {tramo && (
            <div className={styles.popover} style={{ left: 'calc(55% + 24px)', top: '24%' }}>
              <PopoverTramo calle={PUNTO_BLOQUEO.calle} nivel="N41" total={24} defaultValue={[3, 8]} onConfirm={confirmarTramo} onCancel={() => setTramo(false)} punta="left" />
            </div>
          )}
          {selector && (
            <div className={styles.selector}>
              <SelectorDeMomento
                atajos={atajos}
                defaultValor="2026-11-12T12:32"
                min="2026-11-11T07:00"
                max="2026-11-12T14:32"
                onCancelar={() => setSelector(false)}
                onVer={(v) => { setMomento(v); setSelector(false); avanzar(4); }}
              />
            </div>
          )}

          {conPista && (
            <div className={styles.pista} role="status" data-pista>
              <strong>{pasoActual.titulo}</strong>
              <span>→ {pasoActual.pista}</span>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
