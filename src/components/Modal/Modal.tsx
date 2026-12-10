import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Trash2, X } from 'lucide-react';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Aviso } from '../Aviso/Aviso';
import styles from './Modal.module.css';

export type ModalTipo = 'formulario' | 'confirmacion' | 'destructiva';
export type ModalTamano = 'S' | 'M' | 'L';

export interface ModalProps {
  /** Muestra u oculta el modal. */
  abierto: boolean;
  /** Formulario (cuerpo intercambiable) · Confirmación (mensaje) · Destructiva (ícono + botón Danger). */
  tipo?: ModalTipo;
  /** S 400px · M 560px (tablas) · L 720px. */
  tamano?: ModalTamano;
  titulo: string;
  /** Contexto en una línea: equipo · calle · resultado. */
  subtitulo?: string;
  /** Ícono del encabezado. En Destructiva va un basurero por defecto; pasa `null` para quitarlo. */
  icono?: ReactNode;
  /** Muestra la ✕ del encabezado. */
  mostrarCerrar?: boolean;
  /** Texto del botón principal. Por defecto: Confirmar / Continuar / Eliminar según el tipo. */
  textoPrincipal?: string;
  /** Texto del botón secundario. `null` lo oculta. */
  textoSecundario?: string | null;
  /** Deshabilita el botón principal (p. ej. falta un campo obligatorio). */
  principalDeshabilitado?: boolean;
  /** Estado Enviando: spinner en el botón principal y el modal no se puede cerrar. */
  enviando?: boolean;
  /** Mensaje del Aviso de error, sobre el contenido. */
  error?: ReactNode;
  /**
   * Clic en el fondo = Cancelar. Por defecto solo en Formulario y Confirmación;
   * nunca en Destructiva.
   */
  cerrarAlClicFondo?: boolean;
  onPrincipal?: () => void;
  /** Cancelar, ✕, Esc o clic en el fondo. */
  onCerrar: () => void;
  /** Contenido del cuerpo: formulario, mensaje o tabla. */
  children?: ReactNode;
  /**
   * Dibuja el modal en el flujo de la página, sin capa ni portal.
   * Solo para documentación y matrices.
   */
  enLinea?: boolean;
  className?: string;
}

const textoPorTipo: Record<ModalTipo, string> = {
  formulario: 'Confirmar',
  confirmacion: 'Continuar',
  destructiva: 'Eliminar',
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Diálogo modal de VIAT.
 * Figma: `Modal` (1001:2201) y `Modal / Capa (fondo + modal)` (1002:70).
 */
export function Modal({
  abierto,
  tipo = 'formulario',
  tamano = 'S',
  titulo,
  subtitulo,
  icono,
  mostrarCerrar = true,
  textoPrincipal,
  textoSecundario = 'Cancelar',
  principalDeshabilitado = false,
  enviando = false,
  error,
  cerrarAlClicFondo,
  onPrincipal,
  onCerrar,
  children,
  enLinea = false,
  className,
}: ModalProps) {
  const tituloId = useId();
  const cuerpoId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const cancelarRef = useRef<HTMLButtonElement>(null);
  const principalRef = useRef<HTMLButtonElement>(null);
  const cerrarRef = useRef(onCerrar);
  cerrarRef.current = onCerrar;
  const enviandoRef = useRef(enviando);
  enviandoRef.current = enviando;

  const destructiva = tipo === 'destructiva';
  const iconoFinal = icono === undefined ? (destructiva ? <Trash2 size={24} strokeWidth={1.5} absoluteStrokeWidth /> : null) : icono;
  const fondoCierra = cerrarAlClicFondo ?? !destructiva;

  // Foco inicial, trampa de foco, Esc y devolución del foco al cerrar.
  useEffect(() => {
    if (!abierto || enLinea) return;
    const previo = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const inicial =
      destructiva
        ? cancelarRef.current
        : (dialog.querySelector<HTMLElement>(`[data-modal-cuerpo] :is(${FOCUSABLE})`) ?? principalRef.current);
    (inicial ?? dialog).focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        // Un menú abierto dentro del modal (Select, Buscador…) consume su Esc con preventDefault.
        if (e.defaultPrevented) return;
        if (!enviandoRef.current) cerrarRef.current();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previo?.focus?.();
    };
  }, [abierto, enLinea, destructiva]);

  if (!abierto) return null;

  const modal = (
    <div
      ref={dialogRef}
      role={destructiva ? 'alertdialog' : 'dialog'}
      aria-modal={enLinea ? undefined : true}
      aria-labelledby={tituloId}
      aria-describedby={tipo !== 'formulario' ? cuerpoId : undefined}
      tabIndex={-1}
      className={[styles.modal, styles[`tamano${tamano}`], className].filter(Boolean).join(' ')}
    >
      <header className={styles.encabezado}>
        {iconoFinal && (
          <span className={[styles.icono, destructiva && styles.iconoDestructiva].filter(Boolean).join(' ')} aria-hidden="true">
            {iconoFinal}
          </span>
        )}
        <div className={styles.textos}>
          <h2 id={tituloId} className={styles.titulo}>
            {titulo}
          </h2>
          {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
        </div>
        {mostrarCerrar && (
          <IconButton icon={X} label="Cerrar" className={styles.cerrar} onClick={onCerrar} disabled={enviando} />
        )}
      </header>

      <div className={styles.cuerpo} data-modal-cuerpo>
        {error && <Aviso tipo="error">{error}</Aviso>}
        <div id={cuerpoId} className={tipo === 'formulario' ? styles.contenido : styles.mensaje}>
          {children}
        </div>
      </div>

      <footer className={styles.pie}>
        {textoSecundario !== null && (
          <Button ref={cancelarRef} variant="tertiary" onClick={onCerrar} disabled={enviando}>
            {textoSecundario}
          </Button>
        )}
        <Button
          ref={principalRef}
          variant={destructiva ? 'danger' : 'primary'}
          onClick={onPrincipal}
          loading={enviando}
          disabled={principalDeshabilitado}
        >
          {textoPrincipal ?? textoPorTipo[tipo]}
        </Button>
      </footer>
    </div>
  );

  if (enLinea) return modal;

  const onFondo = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && fondoCierra && !enviando) onCerrar();
  };

  return createPortal(
    <div className={styles.capa} onMouseDown={onFondo}>
      {modal}
    </div>,
    document.body,
  );
}
