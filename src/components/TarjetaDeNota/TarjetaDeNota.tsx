import { Lock, LockOpen } from 'lucide-react';
import type { ReactNode } from 'react';
import { IconButton } from '../IconButton/IconButton';
import styles from './TarjetaDeNota.module.css';

export type EstadoNota = 'reciente' | 'fijada' | 'por-expirar';

export interface TarjetaDeNotaProps {
  autor: string;
  /** Hora de publicación, p. ej. «06:40». */
  hora: string;
  texto: ReactNode;
  /**
   * Reciente: expira a las 24 h. Fijada: con candado, no expira.
   * Por expirar: queda menos de 1 h (el pie pasa a rojo).
   */
  estado?: EstadoNota;
  /** Pie, p. ej. «Expira en 18 h» o «Expira en 30 min». En Fijada es «No expira». */
  pie?: string;
  /** Alterna Reciente ↔ Fijada. Sin él, no se muestra el candado (solo coordinadores pueden fijar). */
  onAlternarFijada?: () => void;
  className?: string;
}

/**
 * Nota general del turno (solo coordinadores). El candado alterna Reciente ↔ Fijada.
 * Figma: `Tarjeta de nota` (1447:60).
 */
export function TarjetaDeNota({ autor, hora, texto, estado = 'reciente', pie, onAlternarFijada, className }: TarjetaDeNotaProps) {
  const fijada = estado === 'fijada';
  return (
    <article className={[styles.nota, styles[estado], className].filter(Boolean).join(' ')}>
      <header className={styles.encabezado}>
        <span className={styles.autor}>{autor}</span>
        <span className={styles.hora}>· {hora}</span>
        <span className={styles.pie}>{fijada ? 'No expira' : pie}</span>
        {onAlternarFijada && (
          <IconButton
            icon={fijada ? Lock : LockOpen}
            label={fijada ? 'Quitar candado' : 'Fijar con candado'}
            aria-pressed={fijada}
            className={styles.candado}
            onClick={onAlternarFijada}
          />
        )}
      </header>
      <p className={styles.texto}>{texto}</p>
    </article>
  );
}
