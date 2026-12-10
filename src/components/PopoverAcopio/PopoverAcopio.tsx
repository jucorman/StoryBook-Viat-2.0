import { useId, useState } from 'react';
import { Popover, type PopoverPunta } from '../Popover/Popover';
import { EncabezadoDeEvento } from '../EncabezadoDeEvento/EncabezadoDeEvento';
import { Stepper } from '../Stepper/Stepper';
import { Button } from '../Button/Button';
import { Aviso } from '../Aviso/Aviso';
import parts from '../Popover/popoverParts.module.css';
import styles from './PopoverAcopio.module.css';

export interface MovimientoAcopio {
  /** Hora («14:20») o «Ahora». */
  hora: string;
  /** Descripción del cambio, p. ej. «+1 → 3» o «Creado con 3». */
  cambio: string;
  autor: string;
}

export interface PopoverAcopioProps {
  /** Ubicación, p. ej. «Calle 12 · N41». */
  ubicacion: string;
  /** Baldadas acopiadas. */
  baldadas: number;
  pexOrigen: string;
  motivo: string;
  /** Historial, del más reciente al más antiguo. */
  historial: MovimientoAcopio[];
  /** Se llama al guardar un ajuste con el nuevo total. */
  onActualizar?: (total: number, ajuste: number) => void;
  /** Se llama al cerrar un acopio que quedó en 0. */
  onCerrarAcopio?: () => void;
  onClose?: () => void;
  punta?: PopoverPunta;
  className?: string;
}

const conSigno = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : '0');
const plural = (n: number, s: string, p: string) => `${n} ${Math.abs(n) === 1 ? s : p}`;

/**
 * Detalle de un acopio en una calle: total de baldadas, PEX de origen, motivo, ajuste con − / +
 * (muestra el total resultante antes de guardar) e historial con hora y autor.
 * Si el total queda en 0, propone cerrar el acopio.
 * Figma: `Popover · Acopio` (2419:270). Datos de ejemplo; flujo a validar con el cliente.
 */
export function PopoverAcopio({
  ubicacion,
  baldadas: baldadasIniciales,
  pexOrigen,
  motivo,
  historial: historialInicial,
  onActualizar,
  onCerrarAcopio,
  onClose,
  punta,
  className,
}: PopoverAcopioProps) {
  const tituloId = useId();
  const [baldadas, setBaldadas] = useState(baldadasIniciales);
  const [historial, setHistorial] = useState(historialInicial);
  const [ajuste, setAjuste] = useState(0);
  const [recienActualizado, setRecienActualizado] = useState(false);
  const resultado = baldadas + ajuste;
  const sinBaldadas = baldadas === 0;

  const actualizar = () => {
    setHistorial([{ hora: 'Ahora', cambio: `${conSigno(ajuste)} → ${resultado}`, autor: 'Tú' }, ...historial]);
    setBaldadas(resultado);
    setAjuste(0);
    setRecienActualizado(true);
    onActualizar?.(resultado, ajuste);
  };

  return (
    <Popover
      variante="panel"
      punta={punta}
      role="dialog"
      aria-labelledby={tituloId}
      className={className}
      onKeyDown={(e) => e.key === 'Escape' && onClose?.()}
    >
      <EncabezadoDeEvento tipo="acopio" subtitulo={ubicacion} tituloId={tituloId} onClose={onClose} />

      <div className={styles.resumen}>
        <p className={parts.etiqueta}>Baldadas acopiadas</p>
        <p className={styles.total} aria-live="polite">
          {ajuste !== 0 ? (
            <>
              <span className={`${styles.numero} ${styles.anterior}`}>{baldadas}</span>
              <span className={styles.flecha}>→</span>
              <span className={styles.numero}>{resultado}</span>
            </>
          ) : (
            <span className={styles.numero}>{baldadas}</span>
          )}
          <span className={styles.unidad}>baldadas</span>
        </p>
      </div>

      <dl className={styles.datos}>
        <div>
          <dt>PEX de origen</dt>
          <dd>{pexOrigen}</dd>
        </div>
        <div>
          <dt>Motivo</dt>
          <dd>{motivo}</dd>
        </div>
      </dl>

      <hr className={parts.divisor} />

      {sinBaldadas ? (
        <Aviso tipo="advertencia">El acopio quedó en 0 baldadas. ¿Lo cierras?</Aviso>
      ) : (
        <div className={parts.seccion}>
          <p className={parts.etiqueta} id={`${tituloId}-ajuste`}>Ajustar baldadas</p>
          <div className={styles.filaAjuste}>
            <Stepper
              aria-label="Ajuste de baldadas"
              value={ajuste}
              min={-baldadas}
              onChange={(v) => {
                setAjuste(v);
                setRecienActualizado(false);
              }}
            />
            <span className={styles.ayudaAjuste}>
              {ajuste === 0
                ? '− descuenta · + suma'
                : `${ajuste < 0 ? 'Descuenta' : 'Suma'} ${plural(Math.abs(ajuste), 'baldada', 'baldadas')}`}
            </span>
          </div>
        </div>
      )}

      <div className={parts.seccion}>
        <p className={parts.etiqueta}>Historial</p>
        <ol className={styles.historial}>
          {historial.map((m, k) => (
            <li key={k} className={k === 0 && (recienActualizado || sinBaldadas) && m.hora === 'Ahora' ? styles.nuevo : undefined}>
              <span className={styles.hora}>{m.hora}</span>
              <span className={styles.cambio}>{m.cambio}</span>
              <span className={styles.autor}>{m.autor}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className={parts.acciones}>
        {sinBaldadas ? (
          <>
            <Button size="sm" variant="tertiary" onClick={onClose}>Mantener</Button>
            <Button size="sm" onClick={onCerrarAcopio}>Cerrar acopio</Button>
          </>
        ) : ajuste !== 0 ? (
          <>
            <Button size="sm" variant="tertiary" onClick={() => setAjuste(0)}>Cancelar</Button>
            <Button size="sm" onClick={actualizar}>Actualizar</Button>
          </>
        ) : (
          <Button size="sm" disabled>Actualizar</Button>
        )}
      </div>
    </Popover>
  );
}
