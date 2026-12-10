import { useId } from 'react';
import { NuevaNota } from '../NuevaNota/NuevaNota';
import { TarjetaDeNota, type EstadoNota } from '../TarjetaDeNota/TarjetaDeNota';
import { Eyebrow, PanelLateral, panelStyles } from '../_internal/PanelLateral';
import styles from './PanelTurno.module.css';

export interface NotaTurno {
  id: string;
  autor: string;
  /** «06:40», «ayer 19:30». */
  hora: string;
  texto: string;
  estado: EstadoNota;
  /** «Expira en 18 h». En Fijada se muestra «No expira». */
  pie?: string;
}

export interface PanelTurnoProps {
  /** «Turno A · 08:00–20:00 · Coordinador M. Rojas». */
  turno: string;
  notas: NotaTurno[];
  /** Coordinador: escribe, fija y lee notas. Solo lectura: ve un mensaje (las notas son solo para coordinadores). */
  permiso?: 'coordinador' | 'solo-lectura';
  onPublicar?: (nota: { texto: string; fijada: boolean }) => void;
  onAlternarFijada?: (nota: NotaTurno) => void;
  onCerrar?: () => void;
  className?: string;
}

/**
 * Panel del ítem «Turno» del menú lateral: notas para el próximo turno (fijadas primero) y nueva nota.
 * La actividad del turno se sacó (13 nov): el registro del mapa vive en Historial.
 * Figma: `Panel Turno` (1455:271).
 */
export function PanelTurno({ turno, notas, permiso = 'coordinador', onPublicar, onAlternarFijada, onCerrar, className }: PanelTurnoProps) {
  const id = useId();
  const fijadas = notas.filter((n) => n.estado === 'fijada');
  const recientes = notas.filter((n) => n.estado !== 'fijada');

  if (permiso === 'solo-lectura') {
    return (
      <PanelLateral titulo="Turno" subtitulo={turno} onCerrar={onCerrar} className={className}>
        <section className={styles.soloLectura}>
          <h3 className={styles.seccionTitulo}>Notas del turno</h3>
          <p className={panelStyles.ayuda}>Las notas del turno son solo para coordinadores y administradores.</p>
        </section>
      </PanelLateral>
    );
  }

  const tarjeta = (n: NotaTurno) => (
    <li key={n.id}>
      <TarjetaDeNota
        autor={n.autor}
        hora={n.hora}
        texto={n.texto}
        estado={n.estado}
        pie={n.estado === 'fijada' ? undefined : n.pie}
        onAlternarFijada={onAlternarFijada ? () => onAlternarFijada(n) : undefined}
      />
    </li>
  );

  return (
    <PanelLateral titulo="Turno" subtitulo={turno} onCerrar={onCerrar} className={className}>
      <section className={styles.nueva} aria-labelledby={`${id}-nueva`}>
        <div className={styles.nuevaCabecera}>
          <h3 id={`${id}-nueva`} className={styles.seccionTitulo}>Nueva nota</h3>
          <p className={panelStyles.ayuda}>Para el próximo turno · solo la ven coordinadores</p>
        </div>
        <NuevaNota onPublicar={onPublicar} />
      </section>

      <section className={styles.notas} aria-labelledby={`${id}-notas`}>
        <h3 id={`${id}-notas`} className={styles.seccionTitulo}>
          Notas del turno · {notas.length}
        </h3>
        {notas.length === 0 && <p className={panelStyles.vacio}>Aún no hay notas para el próximo turno.</p>}
        {fijadas.length > 0 && (
          <div className={panelStyles.seccion}>
            <Eyebrow id={`${id}-fijadas`}>Fijadas · {fijadas.length}</Eyebrow>
            <ul className={panelStyles.lista} aria-labelledby={`${id}-fijadas`}>{fijadas.map(tarjeta)}</ul>
          </div>
        )}
        {recientes.length > 0 && (
          <div className={panelStyles.seccion}>
            <Eyebrow id={`${id}-recientes`}>Recientes · {recientes.length}</Eyebrow>
            <ul className={panelStyles.lista} aria-labelledby={`${id}-recientes`}>{recientes.map(tarjeta)}</ul>
          </div>
        )}
      </section>
    </PanelLateral>
  );
}
