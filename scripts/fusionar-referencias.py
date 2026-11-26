#!/usr/bin/env python3
"""Fusiona borradores de referencias de varios agentes en el registro del caso.

Uso:  python3 scripts/fusionar-referencias.py casos/<caso>

- Lee referencias/referencias.md (si ya tiene REF) y luego referencias/_borrador-*.md
  en orden alfabético. Cada borrador usa su propio bloque de números.
- Deduplica por PMID / PMCID / DOI (la primera aparición gana y se juntan los «Usado en»).
- Renumera todo correlativo (REF-01, REF-02, …) y reescribe las citas en TODOS los .md
  del caso en una sola pasada (sin colisiones entre números viejos y nuevos).
- Borra los borradores al terminar.
"""
import re
import sys
from pathlib import Path

case = Path(sys.argv[1]).resolve()
refdir = case / 'referencias'
master = refdir / 'referencias.md'
drafts = sorted(refdir.glob('_borrador-*.md'))
if not drafts:
    sys.exit('No hay borradores _borrador-*.md')

HEAD = re.compile(r'^### \[REF-(\d+)\]', re.M)


def blocks(text):
    """Devuelve (prefacio, [(num, bloque)])."""
    parts = HEAD.split(text)
    pre = parts[0]
    out = []
    for i in range(1, len(parts), 2):
        out.append((parts[i], ('### [REF-%s]' % parts[i]) + parts[i + 1].rstrip() + '\n'))
    return pre, out


def ids(block):
    keys = set()
    for pat in (r'PMID:\s*(\d+)', r'PMCID:\s*(PMC\d+)', r'DOI:\s*(10\.\S+?)[\s·]'):
        for m in re.finditer(pat, block + ' ', re.I):
            keys.add(m.group(1).lower().rstrip('.'))
    return keys


master_text = master.read_text() if master.exists() else ''
preface, existing = blocks(master_text)
sources = [('master', existing)] + [(d.stem, blocks(d.read_text())[1]) for d in drafts]

final = []            # [(bloque, set_ids)]
mapping = {}          # (fuente, num_viejo) -> num_nuevo
seen = {}             # id -> índice en final
for src, blist in sources:
    for num, block in blist:
        keys = ids(block)
        hit = next((seen[k] for k in keys if k in seen), None)
        if hit is not None:
            # Duplicado: añade sus «Usado en» al original
            used = re.search(r'\*\*Usado en:\*\*\s*(.*)', block)
            if used:
                b, k = final[hit]
                m = re.search(r'(\*\*Usado en:\*\*\s*)(.*)', b)
                if m and used.group(1).strip() not in m.group(2):
                    b = b.replace(m.group(0), m.group(0) + ' · ' + used.group(1).strip())
                final[hit] = (b, k)
            mapping[(src, num)] = hit + 1
            continue
        final.append((block, keys))
        idx = len(final) - 1
        for k in keys:
            seen[k] = idx
        mapping[(src, num)] = idx + 1

width = max(2, len(str(len(final))))
fmt = lambda n: 'REF-' + str(n).zfill(width)

# Mapa global número_viejo -> nuevo. Los bloques de los agentes no se solapan,
# así que basta con el número; avisamos si hubiera un conflicto real.
glob = {}
for (src, num), new in mapping.items():
    if num in glob and glob[num] != new:
        print('⚠ número repetido entre fuentes: REF-%s (%s)' % (num, src))
    glob.setdefault(num, new)

REF = re.compile(r'REF-(\d+)')


def renum(text):
    return REF.sub(lambda m: fmt(glob[m.group(1)]) if m.group(1) in glob else m.group(0), text)


body = ''.join('\n' + renum(b).strip() + '\n' for b, _ in final)
if not preface.strip():
    preface = ('# Registro de referencias\n\n> Registro maestro de citas **de este caso** '
               '(numeración propia). Cada entrada procede de una llamada real a Europe PMC / NCBI. '
               'Formato y reglas en la [metodología](../../../metodologia.md).\n')
preface = re.sub(r'\n_Aún no hay referencias\._\n?', '\n', preface)
master.write_text(preface.rstrip() + '\n' + body)

changed = 0
for md in case.rglob('*.md'):
    if md == master or md in drafts:
        continue
    t = md.read_text()
    n = renum(t)
    if n != t:
        md.write_text(n)
        changed += 1

for d in drafts:
    d.unlink()
dups = sum(len(b) for _, b in sources) - len(final)
print('✓ %d referencias (%d duplicadas fusionadas), %d ficheros renumerados' % (len(final), dups, changed))
