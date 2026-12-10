import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { Search, X } from 'lucide-react';
import { FilaDeResultado, type Equipo } from './FilaDeResultado';
import control from '../_internal/control.module.css';
import styles from './Buscador.module.css';

export interface BuscadorProps {
  /** Equipos en los que buscar. */
  equipos: Equipo[];
  /** Sector del Chip Nivel: sus coincidencias se listan primero («En Norte · 2»). */
  sectorActual?: string;
  /** Búsquedas recientes, mostradas con el campo vacío y en foco. */
  recientes?: Equipo[];
  /** Máximo de filas visibles (Figma: ~8). */
  maxResultados?: number;
  /** Se llama al elegir un equipo: el mapa se centra y abre su ficha. */
  onSelect?: (equipo: Equipo) => void;
  placeholder?: string;
  /** Valor inicial del campo (documentación). */
  defaultQuery?: string;
  /** Abre la lista al montar (documentación). */
  defaultOpen?: boolean;
  className?: string;
}

const normalizar = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/** Todas las palabras de la consulta deben coincidir con el inicio de alguna palabra del nombre. */
function coincide(nombre: string, consulta: string) {
  const palabras = normalizar(nombre).split(/\s+/);
  return normalizar(consulta)
    .split(/\s+/)
    .filter(Boolean)
    .every((q) => palabras.some((p) => p.startsWith(q)));
}

/**
 * Buscador del Topbar. Reposo → Foco vacío (recientes) → Escribiendo (coincidencias
 * agrupadas por sector) → Sin resultados (mensaje accionable) → Equipo elegido.
 * Patrón ARIA combobox + listbox con grupos. Teclado: ↑↓ recorrer, Enter ir al equipo, Esc cerrar.
 * Figma: `Buscador` (795:210), `Text Input_buscador` (75:11) y `Fila de resultado` (794:278).
 */
export function Buscador({
  equipos,
  sectorActual,
  recientes = [],
  maxResultados = 8,
  onSelect,
  placeholder = 'Buscar equipo por número o nombre (ej. Pala 18)',
  defaultQuery = '',
  defaultOpen = false,
  className,
}: BuscadorProps) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(defaultQuery);
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(0);
  const [elegido, setElegido] = useState<Equipo | null>(null);

  const grupos = useMemo(() => {
    if (!query.trim()) return recientes.length ? [{ titulo: 'Búsquedas recientes', items: recientes }] : [];
    const hits = equipos.filter((e) => coincide(e.nombre, query)).slice(0, maxResultados);
    if (!sectorActual) return hits.length ? [{ titulo: `Resultados · ${hits.length}`, items: hits }] : [];
    const aqui = hits.filter((e) => e.sector === sectorActual);
    const otros = hits.filter((e) => e.sector !== sectorActual);
    return [
      { titulo: `En ${sectorActual} · ${aqui.length}`, items: aqui },
      { titulo: `En otros sectores · ${otros.length}`, items: otros },
    ].filter((g) => g.items.length);
  }, [query, equipos, recientes, sectorActual, maxResultados]);

  const planos = grupos.flatMap((g) => g.items);
  const sinResultados = open && query.trim() !== '' && planos.length === 0 && !elegido;
  const mostrarLista = open && planos.length > 0;
  const optId = (i: number) => `${id}-opt-${i}`;

  const elegir = (e: Equipo) => {
    setElegido(e);
    setQuery(e.nombre);
    setOpen(false);
    onSelect?.(e);
  };

  const limpiar = () => {
    setQuery('');
    setElegido(null);
    setActive(0);
    setOpen(true);
    inputRef.current?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return setOpen(true);
      if (!planos.length) return;
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + d + planos.length) % planos.length);
    } else if (e.key === 'Enter' && mostrarLista) {
      e.preventDefault();
      elegir(planos[active]);
    } else if (e.key === 'Escape') {
      if (open || query) e.preventDefault();
      if (open) setOpen(false);
      else if (query) limpiar();
    }
  };

  let index = -1;
  return (
    <div className={[styles.buscador, className].filter(Boolean).join(' ')}>
      <div className={`${control.control} ${styles.box}`} data-activo={(open && query !== '') || undefined}>
        <input
          ref={inputRef}
          className={styles.input}
          role="combobox"
          aria-label="Buscar equipo"
          aria-expanded={mostrarLista}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={mostrarLista ? optId(active) : undefined}
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setElegido(null);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
          onKeyDown={onKeyDown}
        />
        {query ? (
          <button type="button" className={styles.clear} aria-label="Limpiar búsqueda" onMouseDown={(e) => e.preventDefault()} onClick={limpiar}>
            <X size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          </button>
        ) : (
          <Search className={styles.searchIcon} size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        )}
      </div>

      {(mostrarLista || sinResultados) && (
        <div className={styles.popover} onMouseDown={(e) => e.preventDefault()}>
          {mostrarLista && (
            <div id={`${id}-list`} role="listbox" aria-label="Resultados" className={styles.list}>
              {grupos.map((g, gi) => (
                <div key={g.titulo} role="group" aria-labelledby={`${id}-g${gi}`}>
                  <div id={`${id}-g${gi}`} className={styles.groupTitle} role="presentation">
                    {g.titulo}
                  </div>
                  {g.items.map((eq) => {
                    index += 1;
                    const i = index;
                    return (
                      <FilaDeResultado
                        key={eq.id}
                        id={optId(i)}
                        equipo={eq}
                        consulta={query}
                        activo={i === active}
                        onMouseEnter={() => setActive(i)}
                        onClick={() => elegir(eq)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          )}
          {mostrarLista && query.trim() !== '' && (
            <p className={styles.hint} aria-hidden="true">↑↓ recorrer · Enter ir al equipo · Esc cerrar</p>
          )}
          {sinResultados && (
            <div className={styles.empty} role="status">
              <p className={styles.emptyTitle}>
                No encontramos <b>{query.trim()}</b>.
              </p>
              <p className={styles.emptyHelp}>Revisa el número o busca por tipo (Pala, Dumper, Jumbo).</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
