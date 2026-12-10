import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Icon } from '../Icon/Icon';
import styles from './Pagination.module.css';

export interface PaginationProps {
  /** Página actual (1-indexada). */
  page: number;
  /** Total de registros. */
  total: number;
  /** Registros por página. */
  pageSize?: number;
  onPageChange: (page: number) => void;
  /** Páginas visibles a cada lado de la actual antes de mostrar «…». */
  siblingCount?: number;
  /** Sustantivo del resumen. Por defecto «Mostrando 1–20 de 41». */
  summary?: (from: number, to: number, total: number) => string;
  className?: string;
}

type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

function range(page: number, count: number, siblings: number): PageItem[] {
  const totalSlots = siblings * 2 + 5;
  if (count <= totalSlots) return Array.from({ length: count }, (_, i) => i + 1);
  const left = Math.max(page - siblings, 2);
  const right = Math.min(page + siblings, count - 1);
  const items: PageItem[] = [1];
  if (left > 2) items.push('ellipsis-start');
  for (let p = left; p <= right; p++) items.push(p);
  if (right < count - 1) items.push('ellipsis-end');
  items.push(count);
  return items;
}

/**
 * Resumen de registros + botones de página. Página activa en naranja.
 * Figma: `Paginación` (2899:134) y `Botón de página` (2899:130).
 */
export function Pagination({
  page,
  total,
  pageSize = 20,
  onPageChange,
  siblingCount = 1,
  summary = (from, to, t) => `Mostrando ${from}–${to} de ${t}`,
  className,
}: PaginationProps) {
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(Math.max(page, 1), pageCount);
  const from = total === 0 ? 0 : (current - 1) * pageSize + 1;
  const to = Math.min(current * pageSize, total);

  return (
    <nav aria-label="Paginación" className={[styles.pagination, className].filter(Boolean).join(' ')}>
      <p className={styles.summary} aria-live="polite">
        {summary(from, to, total)}
      </p>
      <ul className={styles.pages}>
        <li>
          <button
            type="button"
            className={styles.pageButton}
            disabled={current === 1}
            aria-label="Página anterior"
            onClick={() => onPageChange(current - 1)}
          >
            <Icon icon={ChevronLeft} size={20} />
          </button>
        </li>
        {range(current, pageCount, siblingCount).map((item) =>
          typeof item === 'number' ? (
            <li key={item}>
              <button
                type="button"
                className={styles.pageButton}
                aria-current={item === current ? 'page' : undefined}
                aria-label={`Página ${item}`}
                onClick={() => item !== current && onPageChange(item)}
              >
                {item}
              </button>
            </li>
          ) : (
            <li key={item} className={styles.ellipsis} aria-hidden="true">
              …
            </li>
          ),
        )}
        <li>
          <button
            type="button"
            className={styles.pageButton}
            disabled={current === pageCount}
            aria-label="Página siguiente"
            onClick={() => onPageChange(current + 1)}
          >
            <Icon icon={ChevronRight} size={20} />
          </button>
        </li>
      </ul>
    </nav>
  );
}

/** Botón de página suelto, solo para documentar estados (Figma: Botón de página). */
export function PageButtonPreview({
  children,
  state,
  label,
}: {
  children: React.ReactNode;
  state: 'default' | 'hover' | 'active' | 'disabled';
  label: string;
}) {
  return (
    <button
      type="button"
      className={styles.pageButton}
      data-state={state}
      aria-label={label}
      aria-current={state === 'active' ? 'page' : undefined}
      disabled={state === 'disabled'}
    >
      {children}
    </button>
  );
}
