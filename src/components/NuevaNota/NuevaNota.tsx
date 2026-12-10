import { useId, useState } from 'react';
import { Textarea } from '../Textarea/Textarea';
import { Toggle } from '../Toggle/Toggle';
import { Button } from '../Button/Button';
import styles from './NuevaNota.module.css';

export interface NuevaNotaProps {
  /** Largo máximo de la nota. */
  maxLength?: number;
  defaultValue?: string;
  defaultFijada?: boolean;
  onPublicar?: (nota: { texto: string; fijada: boolean }) => void;
  className?: string;
}

/**
 * Composición de una nota de turno: Textarea + «Fijar con candado» + Publicar.
 * Publicar se habilita al escribir; con el interruptor activo la nota se publica fijada.
 * Figma: `Nueva nota` (1447:95).
 */
export function NuevaNota({ maxLength = 200, defaultValue = '', defaultFijada = false, onPublicar, className }: NuevaNotaProps) {
  const id = useId();
  const [texto, setTexto] = useState(defaultValue);
  const [fijada, setFijada] = useState(defaultFijada);
  const vacia = texto.trim() === '';

  const publicar = () => {
    if (vacia) return;
    onPublicar?.({ texto: texto.trim(), fijada });
    setTexto('');
    setFijada(false);
  };

  return (
    <div className={[styles.nuevaNota, className].filter(Boolean).join(' ')}>
      <Textarea
        aria-label="Nueva nota para el turno"
        placeholder="Escribe lo que el próximo turno debe saber…"
        value={texto}
        maxLength={maxLength}
        helper={`${texto.length}/${maxLength}`}
        onChange={(e) => setTexto(e.target.value)}
      />
      <div className={styles.acciones}>
        <Toggle checked={fijada} onChange={setFijada} aria-labelledby={`${id}-fijar`} aria-describedby={`${id}-ayuda`} />
        <span className={styles.etiqueta}>
          <span id={`${id}-fijar`} className={styles.fijar}>Fijar con candado</span>
          <span id={`${id}-ayuda`} className={styles.ayuda}>{fijada ? 'No expira' : 'Si no, expira en 24 h'}</span>
        </span>
        <Button variant={vacia ? 'tertiary' : 'primary'} disabled={vacia} onClick={publicar}>
          Publicar
        </Button>
      </div>
    </div>
  );
}
