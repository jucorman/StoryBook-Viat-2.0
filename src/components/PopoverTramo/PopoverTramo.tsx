import { useId, useRef, useState } from 'react';
import { Popover, type PopoverPunta } from '../Popover/Popover';
import { EncabezadoDeEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import { RielDeZanjas, type RangoZanjas } from '../RielDeZanjas/RielDeZanjas';
import { Link } from '../Link/Link';
import { Button } from '../Button/Button';
import { Aviso } from '../Aviso/Aviso';
import parts from '../Popover/popoverParts.module.css';
import styles from './PopoverTramo.module.css';

export interface PopoverTramoProps {
  /** Nombre de la calle, p. ej. «Calle 7». */
  calle: string;
  /** Nivel o sector, p. ej. «N41». */
  nivel: string;
  /** Zanjas de la calle (Z1…Zn). */
  total: number;
  /** Tramo inicial; «Desde» se precarga donde se soltó el evento. */
  defaultValue?: RangoZanjas;
  /** Bloqueo existente en la calle que se reemplazará al confirmar, p. ej. «Z15–Z18». */
  conflicto?: string;
  onConfirm?: (rango: RangoZanjas) => void;
  onCancel?: () => void;
  punta?: PopoverPunta;
  className?: string;
}

const z = ([a, b]: RangoZanjas, sep = '–') => `Z${a}${sep}Z${b}`;

/**
 * Popover anclado a la calle para elegir el tramo de un bloqueo parcial. Qué → dónde → cuánto.
 * Resultado, botón y riel comparten un mismo valor. «Bloquear calle completa» llena Z1–Zn
 * y se deshace con «Volver a…». Esc cancela.
 * Figma: `Popover · Tramo` (1393:11297).
 */
export function PopoverTramo({
  calle,
  nivel,
  total,
  defaultValue = [1, total],
  conflicto,
  onConfirm,
  onCancel,
  punta,
  className,
}: PopoverTramoProps) {
  const tituloId = useId();
  const [rango, setRango] = useState<RangoZanjas>(defaultValue);
  const parcialRef = useRef<RangoZanjas | null>(null);
  const completa = rango[0] === 1 && rango[1] === total;
  const tramos = rango[1] - rango[0];

  const bloquearCompleta = () => {
    parcialRef.current = rango;
    setRango([1, total]);
  };

  return (
    <Popover
      variante="panel"
      punta={punta}
      role="dialog"
      aria-labelledby={tituloId}
      className={className}
      onKeyDown={(e) => e.key === 'Escape' && onCancel?.()}
    >
      <EncabezadoDeEvento tipo="bloqueo-por-trabajos" subtitulo={`${calle} · ${nivel}`} tituloId={tituloId} onClose={onCancel} />

      {conflicto && (
        <Aviso tipo="advertencia">
          {calle} ya tiene un bloqueo en {conflicto}. Al confirmar, se reemplaza.
        </Aviso>
      )}

      <div className={parts.seccion}>
        <p className={parts.etiqueta}>Tramo a bloquear</p>
        <p className={styles.resultado} aria-live="polite">
          <span className={styles.rango}>{z(rango, ' → ')}</span>
          {completa && <span className={styles.conteo}>· calle completa ({tramos} tramos)</span>}
        </p>
      </div>

      <div className={styles.control}>
        <RielDeZanjas total={total} value={rango} onChange={setRango} label="Tramo a bloquear" />
        <p className={parts.ayuda}>
          {completa
            ? `Se bloquean los ${tramos} tramos de ${calle}. Arrastra un extremo para volver a un tramo parcial.`
            : 'Arrastra los extremos: se ajustan a la zanja más cercana. «Desde» quedó donde soltaste el bloqueo.'}
        </p>
        <div>
          {completa && parcialRef.current ? (
            <Link onClick={() => parcialRef.current && setRango(parcialRef.current)}>Volver a {z(parcialRef.current)}</Link>
          ) : !completa ? (
            <Link onClick={bloquearCompleta}>Bloquear calle completa</Link>
          ) : null}
        </div>
      </div>

      <div className={parts.acciones}>
        <Button variant="tertiary" onClick={onCancel}>Cancelar</Button>
        <Button onClick={() => onConfirm?.(rango)}>{completa ? 'Bloquear calle completa' : `Confirmar ${z(rango)}`}</Button>
      </div>
    </Popover>
  );
}
