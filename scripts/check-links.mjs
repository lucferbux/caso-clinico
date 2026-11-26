#!/usr/bin/env node
// Comprueba que la web no tenga enlaces rotos. Sin dependencias.
//  - [ref: REF-NN] y [[referencias#REF-NN]] existen en el referencias.md DEL CASO.
//  - [[NN-slug]] / [[lineas-investigacion/…]] apuntan a ficheros del caso.
//  - Enlaces markdown relativos y rutas de los _sidebar.md existen.
// Sale con código 1 si hay errores (el workflow de Pages no despliega).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git', '_site', '.github', '.claude', '_templates', 'scripts']);
const errors = [];
const err = (file, msg) => errors.push(`${relative(ROOT, file)}: ${msg}`);

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name) || name.startsWith('.')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

// Quita bloques cercados y código en línea que no sea una cita (la web los deja literales).
function prose(text) {
  return text
    .replace(/^```[\s\S]*?^```/gm, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/`([^`\n]*)`/g, (m, inner) => (/^\[ref:|^\[\[referencias#/.test(inner.trim()) ? inner : ''));
}

function caseRoot(file) {
  const m = relative(ROOT, file).match(/^casos\/[^/]+/);
  return m ? join(ROOT, m[0]) : null;
}

const refCache = new Map();
function refsOf(caseDir) {
  if (!refCache.has(caseDir)) {
    const p = join(caseDir, 'referencias', 'referencias.md');
    const ids = new Set();
    if (existsSync(p)) for (const m of readFileSync(p, 'utf8').matchAll(/^### \[REF-(\d+)\]/gm)) ids.add(m[1]);
    refCache.set(caseDir, ids);
  }
  return refCache.get(caseDir);
}

const target = (p) => existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'README.md')));

for (const file of walk(ROOT)) {
  const raw = readFileSync(file, 'utf8');
  const text = prose(raw);
  const cdir = caseRoot(file);

  // Encabezados de referencia mal formados (rompen el ancla).
  if (file.endsWith(join('referencias', 'referencias.md'))) {
    for (const m of raw.matchAll(/^(#{1,6}) *\[REF-(\d+)\]/gm)) {
      if (m[1] !== '###') err(file, `REF-${m[2]} debe ir con ### (tiene ${m[1]})`);
      if (m[2].length < 2) err(file, `REF-${m[2]} debe tener dos dígitos`);
    }
  }

  // Citas
  const cited = [];
  for (const m of text.matchAll(/\[ref:\s*([^\]]+)\]/g)) for (const r of m[1].matchAll(/REF-(\d+)/g)) cited.push(r[1]);
  for (const m of text.matchAll(/\[\[\s*referencias\s*#\s*REF-(\d+)\s*\]\]/gi)) cited.push(m[1]);
  if (cited.length && !cdir) err(file, 'cita referencias fuera de una carpeta de caso');
  if (cdir) {
    const ids = refsOf(cdir);
    for (const n of new Set(cited)) {
      if (n.length < 2) err(file, `REF-${n} debe tener dos dígitos`);
      else if (!ids.has(n)) err(file, `REF-${n} no existe en ${relative(ROOT, cdir)}/referencias/referencias.md`);
    }
  }

  // Wiki-links a líneas
  for (const m of text.matchAll(/\[\[([^\]]+)\]\]/g)) {
    const inner = m[1].trim();
    if (/^referencias\s*#/i.test(inner)) continue;
    const path = inner.replace(/\.md$/i, '');
    const base = /^\/?casos\//.test(path) ? ROOT : cdir;
    if (!base) { err(file, `[[${inner}]] fuera de una carpeta de caso`); continue; }
    const p = join(base, path.includes('/') ? path : join('lineas-investigacion', path)) + '.md';
    if (!existsSync(p)) err(file, `[[${inner}]] → ${relative(ROOT, p)} no existe`);
  }

  // Enlaces markdown internos
  for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    let href = m[1].split(/[?#]/)[0];
    if (!href || /^(https?:|mailto:)/.test(href)) continue;
    const p = href.startsWith('/') ? join(ROOT, href) : join(dirname(file), href);
    if (!target(p)) err(file, `enlace roto: ${m[1]}`);
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} enlace(s) roto(s):\n  ` + errors.join('\n  '));
  process.exit(1);
}
console.log('✓ Enlaces y referencias correctos');
