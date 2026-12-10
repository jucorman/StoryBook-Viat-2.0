import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import styles from './Topbar.module.css';

export interface SectorOpcion {
  id: string;
  nombre: string;
  /** Texto secundario: «Restringido», «En revisión». */
  nota?: string;
}

export interface ChipNivelProps {
  /** Prefijo del chip. */
  etiqueta?: string;
  sectores: SectorOpcion[];
  /** id del sector visible en el mapa. */
  valor: string;
  onCambiar?: (id: string) => void;
  /** Enlace al final del menú. */
  onMasOpciones?: () => void;
  defaultAbierto?: boolean;
}

/**
 * Chip del Topbar que muestra y cambia el sector visible en el mapa.
 * Figma: `Chip Nivel` (pendiente de cierre en Figma) + `Popover · Sectores`.
 */
export function ChipNivel({
  etiqueta = 'Nivel acarreo',
  sectores,
  valor,
  onCambiar,
  onMasOpciones,
  defaultAbierto = false,
}: ChipNivelProps) {
  const [abierto, setAbierto] = useState(defaultAbierto);
  const raizRef = useRef<HTMLDivElement>(null);
  const botonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const actual = sectores.find((s) => s.id === valor);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: PointerEvent) => {
      if (!raizRef.current?.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener('pointerdown', fuera);
    return () => document.removeEventListener('pointerdown', fuera);
  }, [abierto]);

  const opciones = () => Array.from(raizRef.current?.querySelectorAll<HTMLElement>('[role="menuitemradio"], [role="menuitem"]') ?? []);

  const abrir = (foco: 'actual' | 'primero' | 'ultimo' = 'actual') => {
    setAbierto(true);
    requestAnimationFrame(() => {
      const items = opciones();
      const i = foco === 'ultimo' ? items.length - 1 : foco === 'primero' ? 0 : Math.max(0, sectores.findIndex((s) => s.id === valor));
      items[i]?.focus();
    });
  };

  const cerrar = () => {
    setAbierto(false);
    botonRef.current?.focus();
  };

  const onKeyMenu = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = opciones();
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length]?.focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length]?.focus(); }
    else if (e.key === 'Home') { e.preventDefault(); items[0]?.focus(); }
    else if (e.key === 'End') { e.preventDefault(); items[items.length - 1]?.focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); cerrar(); }
    else if (e.key === 'Tab') setAbierto(false);
  };

  return (
    <div ref={raizRef} className={styles.chipRaiz}>
      <button
        ref={botonRef}
        type="button"
        className={styles.chip}
        aria-haspopup="menu"
        aria-expanded={abierto}
        aria-controls={abierto ? menuId : undefined}
        onClick={() => (abierto ? setAbierto(false) : abrir())}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') { e.preventDefault(); abrir('primero'); }
          if (e.key === 'ArrowUp') { e.preventDefault(); abrir('ultimo'); }
        }}
      >
        <span>
          {etiqueta}: {actual?.nombre ?? '—'}
        </span>
        <ChevronDown size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className={abierto ? styles.chevronAbierto : undefined} />
      </button>

      {abierto && (
        <div id={menuId} role="menu" aria-label="Sector visible en el mapa" className={styles.menuSectores} onKeyDown={onKeyMenu}>
          {sectores.map((s) => {
            const sel = s.id === valor;
            return (
              <button
                key={s.id}
                type="button"
                role="menuitemradio"
                aria-checked={sel}
                tabIndex={-1}
                className={styles.opcionSector}
                onClick={() => {
                  onCambiar?.(s.id);
                  cerrar();
                }}
              >
                <span className={styles.opcionTextos}>
                  <span className="t-body-xs-medium">{s.nombre}</span>
                  {s.nota && <span className={styles.opcionNota}>{s.nota}</span>}
                </span>
                {sel && <Check size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" className={styles.check} />}
              </button>
            );
          })}
          {onMasOpciones && (
            <>
              <div className={styles.divisor} role="separator" />
              <button
                type="button"
                role="menuitem"
                tabIndex={-1}
                className={styles.masOpciones}
                onClick={() => {
                  onMasOpciones();
                  cerrar();
                }}
              >
                Más opciones de vista →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
