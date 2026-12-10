import type { ReactNode } from 'react';
import { Ban, Maximize2, Wrench } from 'lucide-react';
import { IconButton } from '../IconButton/IconButton';
import { Link } from '../Link/Link';
import { IndicadorDeEstado, type EstadoEquipo } from '../Buscador/IndicadorDeEstado';
import { PanelLateral, panelStyles } from '../_internal/PanelLateral';
import {
  FilaColapsable,
  FilaDeBarra,
  FilaDeCambio,
  TarjetaDeEstado,
  nombreEstado,
  type CambioDeEstado,
  type SectorResumen,
} from './piezas';
import styles from './VistaGeneral.module.css';

export interface ConteoEstados {
  operativo: number;
  estacionado: number;
  'fuera-de-servicio': number;
  'sin-posicionar': number;
}

export interface ItemAtencion {
  id: string;
  estado: EstadoEquipo;
  /** «DP09», «4 fuera de servicio»… */
  titulo: string;
  /** «Calle 9 · Norte · Macarena Rojas». */
  detalle?: string;
  /** «16 h 20 min», «esperando 22 min». */
  tiempo?: string;
}

export interface Restriccion {
  id: string;
  titulo: string;
  detalle?: string;
}

export interface EstadoLinea {
  id: string;
  nombre: string;
  /** «Operando» o «En mantención · hasta 07:00 · M. Rojas». */
  estado: string;
  enMantencion?: boolean;
}

export interface TipoDeEquipo {
  tipo: string;
  total: number;
  /** «29 operando · 7 estacionados · 3 F/S». */
  detalle: string;
}

export interface PanelVistaGeneralProps {
  /** «Norte · Turno A · Actualizado 14:32». */
  subtitulo?: ReactNode;
  conteos: ConteoEstados;
  /** Estado por el que está filtrado el mapa (tarjeta activa). */
  filtro?: EstadoEquipo | null;
  onFiltrar?: (estado: EstadoEquipo) => void;
  /** Ítems de «Requiere atención»; el título suma sus cantidades. */
  atencion: ItemAtencion[];
  totalAtencion?: number;
  cambios: CambioDeEstado[];
  /** Cambios de las últimas 2 h (puede ser mayor que los que se muestran). */
  totalCambios?: number;
  onSeleccionarCambio?: (c: CambioDeEstado) => void;
  onVerCambios?: () => void;
  sectores: SectorResumen[];
  onSector?: (sector: string) => void;
  lineas: EstadoLinea[];
  restricciones: Restriccion[];
  tipos: TipoDeEquipo[];
  onExpandir?: () => void;
  onCerrar?: () => void;
}

const ordenEstados: EstadoEquipo[] = ['operativo', 'estacionado', 'fuera-de-servicio', 'sin-posicionar'];

/**
 * Panel «Vista general» (320px): conteos por estado que filtran el mapa, lo que requiere atención,
 * cambios de las últimas 2 h, barras por sector y secciones secundarias plegables.
 * Figma: `Panel Vista general` (1930:71205 · Default).
 */
export function PanelVistaGeneral({
  subtitulo, conteos, filtro, onFiltrar, atencion, totalAtencion, cambios, totalCambios, onSeleccionarCambio,
  onVerCambios, sectores, onSector, lineas, restricciones, tipos, onExpandir, onCerrar,
}: PanelVistaGeneralProps) {
  const total = ordenEstados.reduce((s, e) => s + conteos[e], 0);
  const nCambios = totalCambios ?? cambios.length;
  const nAtencion = totalAtencion ?? conteos['fuera-de-servicio'] + conteos['sin-posicionar'];
  const enMantencion = lineas.filter((l) => l.enMantencion);
  const operando = lineas.filter((l) => !l.enMantencion);
  const resumenLineas = [
    operando.length ? `${operando.map((l) => l.nombre.replace('Línea ', 'L')).join(' y ')} operando` : '',
    ...enMantencion.map((l) => `${l.nombre.replace('Línea ', 'L')} ${l.estado.toLowerCase().split(' · ').slice(0, 2).join(' ')}`),
  ].filter(Boolean).join(' · ');

  return (
    <PanelLateral
      titulo="Vista general"
      subtitulo={subtitulo}
      onCerrar={onCerrar}
      accion={onExpandir && <IconButton icon={Maximize2} label="Expandir la vista general" onClick={onExpandir} />}
      className={styles.panel}
    >
      <section className={styles.seccion} aria-label="Equipos en el mapa">
        <h3 className={styles.seccionTitulo}><span>Equipos en el mapa</span><span className={styles.numero}>{total}</span></h3>
        <div className={styles.grilla}>
          {ordenEstados.map((e) => (
            <TarjetaDeEstado key={e} estado={e} valor={conteos[e]} activa={filtro === e} onClick={() => onFiltrar?.(e)} />
          ))}
        </div>
      </section>

      <div className={panelStyles.divisor} />

      <FilaColapsable titulo={`Requiere atención · ${nAtencion}`} defaultAbierta>
        <ul className={styles.listaSimple}>
          {atencion.map((a) => (
            <li key={a.id} className={styles.itemAtencion}>
              <IndicadorDeEstado estado={a.estado} size={16} />
              <span className={styles.textos}>
                <span className={styles.itemTitulo}>{a.titulo}</span>
                {a.detalle && <span className={styles.contexto}>{a.detalle}</span>}
              </span>
              {a.tiempo && <span className={styles.horaLarga}>{a.tiempo}</span>}
            </li>
          ))}
        </ul>
      </FilaColapsable>

      <section className={styles.seccion} aria-label="Cambios en las últimas 2 h">
        <h3 className={styles.seccionTitulo}><span>Cambios en las últimas 2 h</span><span className={styles.numero}>{nCambios}</span></h3>
        <ul className={styles.listaCambios}>
          {cambios.map((c) => <FilaDeCambio key={c.id} cambio={c} onClick={onSeleccionarCambio} />)}
        </ul>
        {onVerCambios && <Link onClick={onVerCambios}>Ver los {nCambios} cambios →</Link>}
      </section>

      <section className={styles.seccion} aria-label="Por sector">
        <h3 className={styles.seccionTitulo}><span>Por sector</span></h3>
        <div className={styles.listaBarras}>
          {sectores.map((s) => <FilaDeBarra key={s.sector} datos={s} onClick={onSector} />)}
        </div>
      </section>

      <div className={styles.colapsables}>
        <FilaColapsable titulo="Estado de las líneas" resumen={resumenLineas}>
          <ul className={styles.listaSimple}>
            {lineas.map((l) => (
              <li key={l.id} className={styles.itemAtencion}>
                {l.enMantencion ? <Wrench size={16} strokeWidth={1.5} className={styles.iconoMantencion} aria-hidden /> : <IndicadorDeEstado estado="operativo" size={16} />}
                <span className={styles.textos}><span className={styles.itemTitulo}>{l.nombre}</span></span>
                <span className={styles.contexto}>{l.estado}</span>
              </li>
            ))}
          </ul>
        </FilaColapsable>
        <FilaColapsable titulo={`Calles con restricción · ${restricciones.length}`} defaultAbierta resumen={`${restricciones.length} calles`}>
          <ul className={styles.listaSimple}>
            {restricciones.map((r) => (
              <li key={r.id} className={styles.itemAtencion}>
                <Ban size={16} strokeWidth={1.5} className={styles.iconoRestriccion} aria-hidden />
                <span className={styles.textos}>
                  <span className={styles.itemTitulo}>{r.titulo}</span>
                  {r.detalle && <span className={styles.contexto}>{r.detalle}</span>}
                </span>
              </li>
            ))}
          </ul>
        </FilaColapsable>
        <FilaColapsable titulo="Por tipo de equipo" resumen={tipos.map((t) => `${t.tipo} ${t.total}`).join(' · ')}>
          <ul className={styles.listaSimple}>
            {tipos.map((t) => (
              <li key={t.tipo} className={styles.itemAtencion}>
                <span className={styles.textos}>
                  <span className={styles.itemTitulo}>{t.tipo} · {t.total} eq.</span>
                  <span className={styles.contexto}>{t.detalle}</span>
                </span>
              </li>
            ))}
          </ul>
        </FilaColapsable>
      </div>
    </PanelLateral>
  );
}

export { nombreEstado };
