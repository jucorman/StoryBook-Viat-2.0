import type { ReactNode } from 'react';
import { Ban, Wrench } from 'lucide-react';
import { Button } from '../Button/Button';
import { Link } from '../Link/Link';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { FilaDeBarra, FilaDeCambio, TarjetaDeEstado } from './piezas';
import type { PanelVistaGeneralProps, ItemAtencion } from './PanelVistaGeneral';
import styles from './VistaGeneralExpandida.module.css';

export interface VistaGeneralExpandidaProps
  extends Pick<PanelVistaGeneralProps, 'conteos' | 'filtro' | 'onFiltrar' | 'cambios' | 'totalCambios' | 'onSeleccionarCambio' | 'sectores' | 'onSector' | 'lineas' | 'restricciones'> {
  /** «Vista general · Nivel acarreo Norte». */
  titulo: string;
  /** «48 equipos en el mapa · Turno A · 08:00–20:00». */
  subtitulo?: ReactNode;
  hora: string;
  /** Fuera de servicio, del más antiguo al más reciente. */
  fueraDeServicio: ItemAtencion[];
  sinPosicionar: ItemAtencion[];
  sinOperador: ItemAtencion[];
  onVerHistorial?: () => void;
  onVerRestricciones?: () => void;
  onSalir?: () => void;
}

const tarjetas: { estado: EstadoEquipo; etiqueta: string }[] = [
  { estado: 'operativo', etiqueta: 'Operativos' },
  { estado: 'estacionado', etiqueta: 'Estacionados' },
  { estado: 'fuera-de-servicio', etiqueta: 'Fuera de servicio' },
  { estado: 'sin-posicionar', etiqueta: 'Sin posicionar' },
];

function Lista({ items }: { items: ItemAtencion[] }) {
  return (
    <ul className={styles.lista}>
      {items.map((a) => (
        <li key={a.id} className={styles.item}>
          <IndicadorDeEstado estado={a.estado} size={16} />
          <span className={styles.textos}>
            <span className={styles.itemTitulo}>{a.titulo}</span>
            {a.detalle && <span className={styles.detalle}>{a.detalle}</span>}
          </span>
          {a.tiempo && <span className={styles.tiempo}>{a.tiempo}</span>}
        </li>
      ))}
    </ul>
  );
}

/**
 * Vista general a pantalla completa (modo sala de control / monitor grande). Cuatro tarjetas grandes
 * de estado y tarjetas de sector, líneas, atención, cambios y restricciones.
 * Figma: `Panel Vista general` (1930:72414 · vista expandida).
 */
export function VistaGeneralExpandida({
  titulo, subtitulo, hora, conteos, filtro, onFiltrar, sectores, onSector, lineas, fueraDeServicio, sinPosicionar,
  sinOperador, cambios, totalCambios, onSeleccionarCambio, restricciones, onVerHistorial, onVerRestricciones, onSalir,
}: VistaGeneralExpandidaProps) {
  const nAtencion = fueraDeServicio.length + sinPosicionar.length + sinOperador.length;
  return (
    <div className={styles.vista}>
      <header className={styles.encabezado}>
        <div>
          <h1 className={styles.titulo}>{titulo}</h1>
          {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
        </div>
        <div className={styles.derecha}>
          <span className={styles.hora}>{hora}</span>
          {onSalir && <Button variant="tertiary" onClick={onSalir}>Salir</Button>}
        </div>
      </header>

      <div className={styles.cuerpo}>
        <div className={styles.tarjetas}>
          {tarjetas.map((t) => (
            <TarjetaDeEstado key={t.estado} tamano="grande" estado={t.estado} etiqueta={t.etiqueta} valor={conteos[t.estado]} activa={filtro === t.estado} onClick={() => onFiltrar?.(t.estado)} />
          ))}
        </div>

        <div className={styles.columnas}>
          <div className={styles.columna}>
            <section className={styles.card} aria-labelledby="vge-sector">
              <h2 id="vge-sector" className={styles.cardTitulo}>Por sector</h2>
              <div className={styles.barras}>
                {sectores.map((s) => <FilaDeBarra key={s.sector} datos={s} onClick={onSector} />)}
              </div>
            </section>
            <section className={styles.card} aria-labelledby="vge-lineas">
              <h2 id="vge-lineas" className={styles.cardTitulo}>Estado de las líneas</h2>
              <ul className={styles.lineas}>
                {lineas.map((l) => (
                  <li key={l.id} className={l.enMantencion ? styles.lineaMantencion : styles.linea}>
                    {l.enMantencion ? <Wrench size={16} strokeWidth={1.5} aria-hidden /> : <IndicadorDeEstado estado="operativo" size={12} />}
                    <span className={styles.lineaNombre}>{l.nombre}</span>
                    <span className={styles.lineaEstado}>{l.estado}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className={styles.card} aria-labelledby="vge-atencion">
            <h2 id="vge-atencion" className={styles.cardTitulo}><span>Requiere atención</span><span className={styles.cuenta}>{nAtencion}</span></h2>
            <p className={styles.grupo}>Fuera de servicio · {fueraDeServicio.length} · más antiguo primero</p>
            <Lista items={fueraDeServicio} />
            {sinPosicionar.length > 0 && (<><div className={styles.divisor} /><p className={styles.grupo}>Sin posicionar · {sinPosicionar.length}</p><Lista items={sinPosicionar} /></>)}
            {sinOperador.length > 0 && (<><div className={styles.divisor} /><p className={styles.grupo}>Operativos sin operador · {sinOperador.length}</p><Lista items={sinOperador} /></>)}
          </section>

          <div className={styles.columna}>
            <section className={styles.card} aria-labelledby="vge-cambios">
              <h2 id="vge-cambios" className={styles.cardTitulo}><span>Cambios · últimas 2 h</span><span className={styles.cuenta}>{totalCambios ?? cambios.length}</span></h2>
              <ul className={styles.listaCambios}>
                {cambios.map((c) => <FilaDeCambio key={c.id} cambio={c} onClick={onSeleccionarCambio} />)}
              </ul>
              {onVerHistorial && <Link onClick={onVerHistorial}>Ver todos en Historial →</Link>}
            </section>
            <section className={styles.card} aria-labelledby="vge-restricciones">
              <h2 id="vge-restricciones" className={styles.cardTitulo}><span>Calles con restricción</span><span className={styles.cuenta}>{restricciones.length}</span></h2>
              <ul className={styles.lista}>
                {restricciones.map((r) => (
                  <li key={r.id} className={styles.item}>
                    <Ban size={16} strokeWidth={1.5} className={styles.iconoRestriccion} aria-hidden />
                    <span className={styles.textos}>
                      <span className={styles.itemTitulo}>{r.titulo}</span>
                      {r.detalle && <span className={styles.detalle}>{r.detalle}</span>}
                    </span>
                  </li>
                ))}
              </ul>
              {onVerRestricciones && <Link onClick={onVerRestricciones}>Ver más →</Link>}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
