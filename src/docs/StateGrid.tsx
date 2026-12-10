import type { ReactNode } from 'react';

/** Grilla de documentación: filas × columnas, como las matrices de variantes en Figma. */
export function StateGrid({
  columns,
  rows,
  render,
}: {
  columns: string[];
  rows: string[];
  render: (row: string, column: string) => ReactNode;
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `max-content repeat(${columns.length}, max-content)`,
        gap: '16px 24px',
        alignItems: 'center',
        padding: 24,
        borderRadius: 12,
        background: 'var(--color-background-surface)',
      }}
    >
      <span />
      {columns.map((c) => (
        <span key={c} className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
          {c}
        </span>
      ))}
      {rows.map((r) => (
        <Row key={r} label={r}>
          {columns.map((c) => (
            <div key={c}>{render(r, c)}</div>
          ))}
        </Row>
      ))}
    </div>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <>
      <span className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
        {label}
      </span>
      {children}
    </>
  );
}
