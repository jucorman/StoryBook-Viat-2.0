// Genera src/tokens/tokens.css y src/tokens/tokens.json a partir de tokens/figma-variables.txt
// Convención: "color/text/primary" -> --color-text-primary
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = readFileSync(resolve(root, 'tokens/figma-variables.txt'), 'utf8');

const toVar = (name) => '--' + name.trim().toLowerCase().replace(/[\s/]+/g, '-');
const toValue = (raw, unit) => {
  const v = raw.trim();
  if (v.startsWith('@')) return `var(${toVar(v.slice(1))})`;
  if (unit === 'px' && /^-?\d+(\.\d+)?$/.test(v)) return `${v}px`;
  return v;
};

const groups = []; // { name, modes, unit, tokens: [{ name, values[] }] }
let current = null;
for (const line of src.split('\n')) {
  if (!line.trim() || (line.startsWith('#') && !line.startsWith('##'))) continue;
  const header = line.match(/^##\s+(.+?)\s+\[(.+)\]/);
  if (header) {
    const tag = header[2].split(',').map((s) => s.trim());
    current = {
      name: header[1],
      modes: tag.length > 1 ? tag : ['Value'],
      unit: tag[0] === 'px' ? 'px' : null,
      tokens: [],
    };
    groups.push(current);
    continue;
  }
  const m = line.match(/^(.+?)\s=\s(.+)$/);
  if (!m || !current) continue;
  current.tokens.push({ name: m[1], values: m[2].split(' | ').map((v) => toValue(v, current.unit)) });
}

const light = [];
const dark = [];
const json = {};
for (const g of groups) {
  json[g.name] = g.tokens.map((t) => ({ name: t.name, cssVar: toVar(t.name), values: t.values }));
  light.push(`  /* ${g.name} */`);
  if (g.modes.length > 1) dark.push(`  /* ${g.name} */`);
  for (const t of g.tokens) {
    light.push(`  ${toVar(t.name)}: ${t.values[0]};`);
    if (g.modes.length > 1) dark.push(`  ${toVar(t.name)}: ${t.values[1] ?? t.values[0]};`);
  }
}

const css = `/* ⚠️ Archivo generado por scripts/build-tokens.mjs — no editar a mano. */
/* Fuente: tokens/figma-variables.txt (Figma · Codelco — Design System) */

:root,
[data-theme='light'] {
  color-scheme: light;
${light.join('\n')}
}

[data-theme='dark'] {
  color-scheme: dark;
${dark.join('\n')}
}
`;

mkdirSync(resolve(root, 'src/tokens'), { recursive: true });
writeFileSync(resolve(root, 'src/tokens/tokens.css'), css);
writeFileSync(resolve(root, 'src/tokens/tokens.json'), JSON.stringify(json, null, 2));
const count = groups.reduce((n, g) => n + g.tokens.length, 0);
console.log(`✓ ${count} tokens → src/tokens/tokens.css`);
