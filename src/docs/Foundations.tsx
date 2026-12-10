import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import tokens from '../tokens/tokens.json';
import * as Lucide from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Token = { name: string; cssVar: string; values: string[] };
const groups = tokens as Record<string, Token[]>;

/* Los bloques MDX se renderizan fuera del iframe de historias con su propio tema,
   así que estos helpers envuelven su contenido en un contenedor con data-theme. */
export function Themed({ children, theme }: { children: ReactNode; theme?: 'light' | 'dark' }) {
  const [current, setCurrent] = useState<string>(theme ?? 'light');
  useEffect(() => {
    if (theme) return;
    const read = () => setCurrent(document.documentElement.getAttribute('data-theme') || 'light');
    read();
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, [theme]);
  return (
    <div
      data-theme={current}
      className="sb-unstyled"
      style={{
        background: 'var(--color-background-canvas)',
        color: 'var(--color-text-primary)',
        fontFamily: 'var(--typography-family-body)',
        padding: 24,
        borderRadius: 12,
        margin: '16px 0',
      }}
    >
      {children}
    </div>
  );
}

const resolved = (cssVar: string) => `var(${cssVar})`;

function useComputed(cssVar: string, theme: string) {
  const [value, setValue] = useState('');
  useEffect(() => {
    const el = document.createElement('div');
    el.setAttribute('data-theme', theme);
    el.style.color = `var(${cssVar})`;
    document.body.appendChild(el);
    const rgb = getComputedStyle(el).color;
    document.body.removeChild(el);
    const m = rgb.match(/\d+(\.\d+)?/g);
    if (m) {
      const [r, g, b, a] = m.map(Number);
      const hex = '#' + [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('');
      setValue(a !== undefined && a < 1 ? `${hex} · ${Math.round(a * 100)}%` : hex);
    }
  }, [cssVar, theme]);
  return value;
}

function Swatch({ token, size = 'md', theme = 'light' }: { token: Token; size?: 'sm' | 'md'; theme?: string }) {
  const hex = useComputed(token.cssVar, theme);
  const alias = token.values[theme === 'dark' ? 1 : 0] ?? token.values[0];
  const isAlias = alias.startsWith('var(');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, width: size === 'sm' ? 96 : 160 }}>
      <div
        style={{
          height: size === 'sm' ? 48 : 56,
          borderRadius: 8,
          background: resolved(token.cssVar),
          boxShadow: 'inset 0 0 0 1px var(--color-border-default)',
        }}
      />
      <span className="t-caption-medium">{token.name.split('/').slice(-1)[0]}</span>
      <code className="t-mono-label" style={{ color: 'var(--color-text-secundary)', wordBreak: 'break-all' }}>
        {token.cssVar}
      </code>
      <span className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
        {hex}
        {isAlias ? ` · ${alias.replace(/var\(--|\)/g, '')}` : ''}
      </span>
    </div>
  );
}

/** Rampas de primitivos agrupadas por familia (neutral, orange-codelco, teal…). */
export function PrimitiveRamps() {
  const byFamily: Record<string, Token[]> = {};
  for (const t of groups.Primitives) {
    const family = t.name.split('/').slice(0, -1).join('/');
    (byFamily[family] ||= []).push(t);
  }
  return (
    <Themed theme="light">
      {Object.entries(byFamily).map(([family, list]) => (
        <div key={family} style={{ marginBottom: 24 }}>
          <p className="t-label-eyebrow" style={{ textTransform: 'uppercase', margin: '0 0 12px' }}>
            {family}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {list.map((t) => (
              <Swatch key={t.name} token={t} size="sm" />
            ))}
          </div>
        </div>
      ))}
    </Themed>
  );
}

/** Tokens semánticos (colección Color) filtrados por prefijo, en ambos modos. */
export function SemanticColors({ prefix }: { prefix: string }) {
  const list = groups.Color.filter((t) => t.name.startsWith(prefix));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
      {(['light', 'dark'] as const).map((theme) => (
        <Themed key={theme} theme={theme}>
          <p className="t-label-eyebrow" style={{ textTransform: 'uppercase', margin: '0 0 12px' }}>
            {theme === 'light' ? 'Light' : 'Dark'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {list.map((t) => (
              <Swatch key={t.name} token={t} size="sm" theme={theme} />
            ))}
          </div>
        </Themed>
      ))}
    </div>
  );
}

const textStyles: { name: string; cls: string; spec: string }[] = [
  { name: 'Display/Heading', cls: 't-display-heading', spec: 'Montserrat Bold · 24/30 · −0.2' },
  { name: 'Heading/Section', cls: 't-heading-section', spec: 'Montserrat Bold · 18/22' },
  { name: 'Label/Eyebrow', cls: 't-label-eyebrow', spec: 'Montserrat Bold · 12/14 · +0.6' },
  { name: 'Body M/Regular', cls: 't-body-m-regular', spec: 'Roboto Regular · 18/24' },
  { name: 'Body M/Medium', cls: 't-body-m-medium', spec: 'Roboto Medium · 18/24' },
  { name: 'Body M/Bold', cls: 't-body-m-bold', spec: 'Roboto Bold · 18/24' },
  { name: 'Body SM/Regular', cls: 't-body-sm-regular', spec: 'Roboto Regular · 16/24' },
  { name: 'Body SM/Medium', cls: 't-body-sm-medium', spec: 'Roboto Medium · 16/24' },
  { name: 'Body SM/Bold', cls: 't-body-sm-bold', spec: 'Roboto Bold · 16/24' },
  { name: 'Body XS/Regular', cls: 't-body-xs-regular', spec: 'Roboto Regular · 14/22' },
  { name: 'Body XS/Medium', cls: 't-body-xs-medium', spec: 'Roboto Medium · 14/22' },
  { name: 'Body XS/Bold', cls: 't-body-xs-bold', spec: 'Roboto Bold · 14/22' },
  { name: 'Body XS/Medium Underline', cls: 't-body-xs-medium-underline', spec: 'Roboto Medium · 14/22 · subrayado' },
  { name: 'Caption/Regular', cls: 't-caption-regular', spec: 'Roboto Regular · 12/16' },
  { name: 'Caption/Medium', cls: 't-caption-medium', spec: 'Roboto Medium · 12/16 · +0.2' },
  { name: 'Caption/Bold', cls: 't-caption-bold', spec: 'Roboto Bold · 12/16 · +0.2' },
  { name: 'Mono/Data', cls: 't-mono-data', spec: 'Roboto Mono Medium · 14/17' },
  { name: 'Mono/Label', cls: 't-mono-label', spec: 'Roboto Mono Regular · 12/16' },
  { name: 'Data/Large', cls: 't-data-large', spec: 'Roboto Medium · 24/30' },
];

export function TypeScale() {
  return (
    <Themed>
      {textStyles.map((s) => (
        <div
          key={s.name}
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 1fr',
            gap: 16,
            alignItems: 'baseline',
            padding: '12px 0',
            borderBottom: '1px solid var(--color-border-default)',
          }}
        >
          <div>
            <div className="t-caption-medium">{s.name}</div>
            <code className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
              .{s.cls}
            </code>
            <div className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
              {s.spec}
            </div>
          </div>
          <span className={s.cls}>Visualizador Integral de Actividades en Terreno</span>
        </div>
      ))}
    </Themed>
  );
}

export function SpacingScale() {
  return (
    <Themed>
      {groups.Spacing.map((t) => (
        <div key={t.name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '6px 0' }}>
          <code className="t-mono-label" style={{ width: 180 }}>
            {t.cssVar}
          </code>
          <span className="t-mono-label" style={{ width: 40, color: 'var(--color-text-secundary)' }}>
            {t.values[0]}
          </span>
          <div style={{ height: 16, width: resolved(t.cssVar), background: 'var(--color-accent-orange)', borderRadius: 2 }} />
        </div>
      ))}
    </Themed>
  );
}

export function RadiusScale() {
  return (
    <Themed>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {groups.Radius.map((t) => (
          <div key={t.name} style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-start' }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: resolved(t.cssVar),
                background: 'var(--color-background-surface)',
                border: '1.5px solid var(--color-border-active)',
              }}
            />
            <code className="t-mono-label">{t.cssVar}</code>
            <span className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
              {t.values[0]}
            </span>
          </div>
        ))}
      </div>
    </Themed>
  );
}

export function ElevationScale() {
  return (
    <Themed>
      <div style={{ display: 'flex', gap: 48, padding: 24 }}>
        {groups.Elevation.map((t) => (
          <div
            key={t.name}
            style={{
              width: 220,
              height: 120,
              borderRadius: 12,
              padding: 16,
              background: 'var(--color-background-surface)',
              boxShadow: resolved(t.cssVar),
            }}
          >
            <div className="t-body-xs-medium">{t.name}</div>
            <code className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
              {t.cssVar}
            </code>
          </div>
        ))}
      </div>
    </Themed>
  );
}

export function MotionTokens() {
  const [play, setPlay] = useState(false);
  const durations = groups.Motion.filter((t) => t.name.includes('duration'));
  const easings = groups.Motion.filter((t) => t.name.includes('easing'));
  const bar: CSSProperties = { width: 24, height: 24, borderRadius: 6, background: 'var(--color-accent-orange)' };
  return (
    <Themed>
      <button
        type="button"
        onClick={() => setPlay((p) => !p)}
        className="t-body-xs-medium"
        style={{ marginBottom: 16, padding: '4px 12px', borderRadius: 8, border: '1px solid var(--color-border-default)', background: 'var(--color-background-surface)', color: 'inherit', cursor: 'pointer' }}
      >
        ▶ Reproducir
      </button>
      {[...durations.map((d) => ({ t: d, dur: d.cssVar, ease: '--motion-easing-standard' })), ...easings.map((e) => ({ t: e, dur: '--motion-duration-slow', ease: e.cssVar }))].map(
        ({ t, dur, ease }) => (
          <div key={t.name} style={{ display: 'grid', gridTemplateColumns: '260px 1fr', alignItems: 'center', gap: 16, padding: '6px 0' }}>
            <div>
              <code className="t-mono-label">{t.cssVar}</code>
              <div className="t-mono-label" style={{ color: 'var(--color-text-secundary)' }}>
                {t.values[0]}
              </div>
            </div>
            <div style={{ position: 'relative', height: 24, background: 'var(--color-background-raised)', borderRadius: 6 }}>
              <div style={{ ...bar, transform: play ? 'translateX(calc(min(400px, 100%) - 24px))' : 'none', transition: `transform var(${dur}) var(${ease})` }} />
            </div>
          </div>
        ),
      )}
    </Themed>
  );
}

/** Íconos Lucide usados en el DS (página «Iconos» de Figma). */
const dsIcons: [string, string][] = [
  ['lock', 'Lock'], ['lock-open', 'LockOpen'], ['ban', 'Ban'], ['message-square', 'MessageSquare'], ['clock', 'Clock'],
  ['plus', 'Plus'], ['minus', 'Minus'], ['x', 'X'], ['calendar', 'Calendar'], ['circle-user', 'CircleUser'],
  ['settings', 'Settings'], ['log-out', 'LogOut'], ['refresh-cw', 'RefreshCw'], ['repeat', 'Repeat'],
  ['triangle-alert', 'TriangleAlert'], ['octagon-alert', 'OctagonAlert'], ['chart-pie', 'ChartPie'],
  ['chart-column', 'ChartColumn'], ['file-text', 'FileText'], ['layout-dashboard', 'LayoutDashboard'],
  ['layout-grid', 'LayoutGrid'], ['maximize-2', 'Maximize2'], ['chevron-right', 'ChevronRight'],
  ['chevron-down', 'ChevronDown'], ['chevron-up', 'ChevronUp'], ['chevron-left', 'ChevronLeft'], ['arrow-left', 'ArrowLeft'],
  ['grip-vertical', 'GripVertical'], ['hard-hat', 'HardHat'], ['flask-conical', 'FlaskConical'], ['footprints', 'Footprints'],
  ['mountain', 'Mountain'], ['wrench', 'Wrench'], ['route', 'Route'], ['bomb', 'Bomb'], ['flame', 'Flame'],
  ['history', 'History'], ['a-large-small', 'ALargeSmall'], ['moon', 'Moon'], ['trending-down', 'TrendingDown'],
  ['trash-2', 'Trash2'], ['ellipsis', 'Ellipsis'], ['layers', 'Layers'], ['users', 'Users'], ['map', 'Map'], ['info', 'Info'],
];

export function IconGallery() {
  const lib = Lucide as unknown as Record<string, LucideIcon>;
  return (
    <Themed>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 8 }}>
        {dsIcons.map(([name, comp]) => {
          const C = lib[comp];
          if (!C) return null;
          return (
            <div
              key={name}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 12, borderRadius: 8, background: 'var(--color-background-surface)' }}
            >
              <C size={24} strokeWidth={1.5} absoluteStrokeWidth color="var(--color-icon-default)" />
              <code className="t-mono-label" style={{ color: 'var(--color-text-secundary)', textAlign: 'center' }}>
                {name}
              </code>
            </div>
          );
        })}
      </div>
    </Themed>
  );
}
