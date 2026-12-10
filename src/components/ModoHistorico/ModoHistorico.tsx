import { useEffect, useRef, useState, type ReactNode } from 'react';
import { History, X } from 'lucide-react';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { DateTimePicker } from '../DateTimePicker/DateTimePicker';
import styles from './ModoHistorico.module.css';

/* ───────────── Banda · Modo histórico (1536:11) ───────────── */

export interface BandaModoHistoricoProps {
  /** «jue 12 nov · 14:00». */
  momento: string;
  /** Segunda línea. */
  detalle?: string;
  onVolver: () => void;
}

/**
 * Fija arriba del mapa mientras se ve un momento anterior. Fondo inverso (no usa colores de estado).
 * «Volver a ahora» regresa al estado en vivo. Figma: `Banda · Modo histórico` (1536:11).
 */
export function BandaModoHistorico({ momento, detalle = 'No es el estado actual · solo lectura', onVolver }: BandaModoHistoricoProps) {
  return (
    <div className={styles.banda} role="status">
      <History size={20} strokeWidth={1.5} aria-hidden className={styles.bandaIcono} />
      <div className={styles.bandaTextos}>
        <p className={styles.bandaTitulo}>Estás viendo el mapa del {momento}</p>
        <p className={styles.bandaDetalle}>{detalle}</p>
      </div>
      <Button onClick={onVolver}>Volver a ahora</Button>
    </div>
  );
}

/**
 * Contenedor del mapa en modo histórico: borde inverso de 3 px y la banda centrada arriba.
 * El contenido (mapa) debe quedar en solo lectura.
 */
export function MarcoModoHistorico({ activo, banda, children }: { activo: boolean; banda?: ReactNode; children: ReactNode }) {
  return (
    <div className={activo ? styles.marcoActivo : styles.marco} aria-readonly={activo || undefined}>
      {activo && <div className={styles.marcoBanda}>{banda}</div>}
      {children}
    </div>
  );
}

/* ───────────── Selector de momento (1536:19) ───────────── */

export interface AtajoMomento {
  id: string;
  etiqueta: string;
  /** Texto a la derecha: «hoy 08:00». */
  cuando: string;
  /** Valor `YYYY-MM-DDTHH:mm`. */
  valor: string;
}

export interface SelectorDeMomentoProps {
  atajos: AtajoMomento[];
  /** Valor inicial del Date Time Picker. */
  defaultValor?: string;
  /** Límite inferior (inicio de la secuencia 7×7). */
  min?: string;
  max?: string;
  ayuda?: string;
  onVer: (valor: string) => void;
  onCancelar: () => void;
}

/**
 * Popover que abre «Ver el mapa a otra hora» (Panel Historial): atajos o fecha y hora exacta.
 * Un atajo activa el modo histórico de inmediato; «Ver el mapa» usa la fecha elegida.
 * Figma: `Selector de momento` (1536:19).
 */
export function SelectorDeMomento({ atajos, defaultValor = '', min, max, ayuda = 'Disponible desde el inicio de la secuencia (miér 07:00).', onVer, onCancelar }: SelectorDeMomentoProps) {
  const [valor, setValor] = useState(defaultValor);
  const ref = useRef<HTMLDivElement>(null);
  const fuera = !!valor && ((min && valor < min) || (max && valor > max));

  useEffect(() => {
    ref.current?.querySelector<HTMLButtonElement>('button[data-atajo]')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onCancelar(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onCancelar]);

  return (
    <div ref={ref} className={styles.selector} role="dialog" aria-labelledby="selector-momento-titulo">
      <header className={styles.selectorEncabezado}>
        <div>
          <h2 id="selector-momento-titulo" className={styles.selectorTitulo}>Ver el mapa a otra hora</h2>
          <p className={styles.texto}>El mapa mostrará los equipos y eventos de ese momento.</p>
        </div>
        <IconButton icon={X} label="Cerrar" onClick={onCancelar} />
      </header>

      <section aria-labelledby="selector-atajos">
        <p id="selector-atajos" className={styles.eyebrow}>Atajos</p>
        <ul className={styles.atajos}>
          {atajos.map((a) => (
            <li key={a.id}>
              <button type="button" data-atajo className={styles.atajo} onClick={() => onVer(a.valor)}>
                <span>{a.etiqueta}</span>
                <span className={styles.cuando}>{a.cuando}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.exacto}>
        <p className={styles.eyebrow} id="selector-exacto">O elige fecha y hora</p>
        <DateTimePicker
          aria-label="Fecha y hora"
          value={valor}
          onChange={setValor}
          min={min}
          max={max}
          helper={ayuda}
          error={fuera ? 'Esa fecha está fuera de la secuencia actual.' : undefined}
        />
      </section>

      <footer className={styles.pie}>
        <Button variant="secondary" onClick={onCancelar}>Cancelar</Button>
        <Button onClick={() => onVer(valor)} disabled={!valor || !!fuera}>Ver el mapa</Button>
      </footer>
    </div>
  );
}
