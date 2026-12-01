#!/usr/bin/env python3
"""Recursos gráficos de un caso con el estilo de la plantilla (plantilla-presentacion.md).

Uso:  ~/.venvs/casos/bin/python scripts/recursos.py casos/2026-11-tep-nodulo-suprarrenal

Genera PNG (200 ppp) y SVG en casos/<caso>/imagenes/ y un índice imagenes/recursos.json
que usa la página recursos.md. Toda cifra sale de case-clinic.md o de una REF del caso.
"""
import json
import math
import random
import sys
from pathlib import Path

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Ellipse, FancyArrowPatch, Rectangle

# ---------------------------------------------------------------- estilo
CIR = '#4D1434'   # ciruela (dominante)
MAG = '#903163'   # magenta
FRA = '#B2324B'   # frambuesa
GRI = '#969FA7'   # gris azulado
CEL = '#66B1CE'   # celeste
AZU = '#40619D'   # azul
TXT = '#3D3D3D'
CLA = '#EBEBEB'
TACHON = '#C00000'
VERDE = '#2E7D4F'

plt.rcParams.update({
    'font.family': ['Gill Sans', 'Arial Unicode MS', 'DejaVu Sans'], 'font.size': 13, 'text.color': TXT,
    'svg.fonttype': 'none', 'axes.edgecolor': GRI, 'axes.labelcolor': TXT,
    'xtick.color': TXT, 'ytick.color': TXT,
})

CASE = Path(sys.argv[1]).resolve()
OUT = CASE / 'imagenes'
OUT.mkdir(exist_ok=True)
INDEX = []
random.seed(7)


def lienzo(w=10, h=5.625):
    fig = plt.figure(figsize=(w, h), facecolor='white')
    ax = fig.add_axes([0, 0, 1, 1])
    ax.set_xlim(0, w); ax.set_ylim(0, h); ax.axis('off')
    return fig, ax


def guardar(fig, nombre, titulo, descripcion, grupo, fuente=''):
    for ext in ('png', 'svg'):
        fig.savefig(OUT / f'{nombre}.{ext}', dpi=200, facecolor='white')
    plt.close(fig)
    INDEX.append({'archivo': nombre, 'titulo': titulo, 'descripcion': descripcion,
                  'grupo': grupo, 'fuente': fuente})


def pie(ax, texto, w=10):
    ax.text(w - 0.15, 0.12, texto, ha='right', va='bottom', fontsize=8, color=GRI)


def caja(ax, x, y, w, h, color, texto='', tc='white', fs=13, r=0.12, bold=False, ec=None, lw=0, ha='center'):
    ax.add_patch(FancyBboxPatch((x, y), w, h, boxstyle=f'round,pad=0,rounding_size={r}',
                                fc=color, ec=ec or color, lw=lw))
    if texto:
        tx = x + w / 2 if ha == 'center' else x + 0.18
        ax.text(tx, y + h / 2, texto, ha=ha, va='center', color=tc, fontsize=fs,
                fontweight='bold' if bold else 'normal', linespacing=1.25, wrap=True)


def doble_marco(ax, x, y, w, h, texto, fs=15):
    """Tarjeta de doble marco de la plantilla: bloque ciruela + tarjeta clara desplazada."""
    caja(ax, x, y + 0.18, w - 0.25, h - 0.18, CIR, r=0.18)
    caja(ax, x + 0.25, y, w - 0.25, h - 0.18, '#F4F1F3', texto, tc=CIR, fs=fs, r=0.18, ec=MAG, lw=1.6, bold=True)


def flecha(ax, x1, y1, x2, y2, color=GRI, lw=1.6, estilo='-|>', rad=0.0, ls='-'):
    ax.add_patch(FancyArrowPatch((x1, y1), (x2, y2), arrowstyle=estilo, mutation_scale=14,
                                 color=color, lw=lw, connectionstyle=f'arc3,rad={rad}', linestyle=ls))


def tachon(ax, x1, y1, x2, y2, lw=3.2):
    """Tachón rojo «a mano alzada»: la firma de la plantilla."""
    n = 30
    xs = [x1 + (x2 - x1) * i / n for i in range(n + 1)]
    ys = [y1 + (y2 - y1) * i / n + random.uniform(-0.025, 0.025) for i in range(n + 1)]
    ax.plot(xs, ys, color=TACHON, lw=lw, solid_capstyle='round', alpha=0.9)


def ovalo(ax, x, y, w, h, color=CIR):
    ax.add_patch(Ellipse((x, y), w, h, fc='none', ec=color, lw=2.2))


def banda_titulo(ax, texto, w=10, h=5.625):
    """Triple raya + banda ciruela (para recursos que van a pantalla completa)."""
    tercio = (w - 0.6) / 3
    for i, c in enumerate((CIR, MAG, GRI)):
        ax.add_patch(Rectangle((0.3 + i * tercio, h - 0.32), tercio - 0.08, 0.05, color=c))
    ax.add_patch(Rectangle((0.3, h - 1.05), w - 0.6, 0.6, color=CIR))
    ax.text(0.5, h - 0.75, texto.upper(), color='white', fontsize=17, va='center')


# ================================================================ RECURSOS

def r_paleta():
    fig, ax = lienzo(10, 3)
    cols = [(CIR, 'Ciruela', 'dominante'), (MAG, 'Magenta', 'secundario'), (FRA, 'Frambuesa', 'en contra'),
            (GRI, 'Gris azulado', 'neutro'), (CEL, 'Celeste', 'datos'), (AZU, 'Azul', 'datos'), (TACHON, 'Tachón', 'descartes')]
    for i, (c, n, u) in enumerate(cols):
        x = 0.3 + i * 1.38
        caja(ax, x, 1.0, 1.2, 1.5, c, r=0.15)
        ax.text(x + 0.6, 0.72, n, ha='center', fontsize=11, fontweight='bold')
        ax.text(x + 0.6, 0.45, c, ha='center', fontsize=10, color=GRI)
        ax.text(x + 0.6, 0.2, u, ha='center', fontsize=9, color=GRI, style='italic')
    guardar(fig, '00-paleta', 'Paleta de la plantilla', 'Colores del tema «Dividend» y su uso.', 'Plantilla')


def r_banda_ejemplo():
    fig, ax = lienzo()
    banda_titulo(ax, 'Causas endocrino-metabólicas: síndrome de Cushing')
    ax.text(0.6, 3.6, '✓  A favor', color=VERDE, fontsize=16, fontweight='bold')
    ax.text(0.6, 2.2, '✗  En contra', color=FRA, fontsize=16, fontweight='bold')
    ax.text(0.6, 0.5, 'Ejemplo del marco de diapositiva de hipótesis (triple raya + banda ciruela).', fontsize=10, color=GRI)
    guardar(fig, '01-marco-hipotesis', 'Marco de diapositiva de hipótesis', 'Triple raya, banda de título y bloque a favor / en contra, listo para rellenar.', 'Plantilla')


def r_cronologia():
    fig, ax = lienzo(12, 4.5)
    hitos = [
        ('2016', 'TC sin nódulo\nsuprarrenal', GRI),
        ('2022', 'Prótesis aórtica\nbiológica', GRI),
        ('Abr 2026', 'Independiente →\nconducta y debilidad\n«ansiedad» · DM2 de novo', MAG),
        ('May 2026', 'Neurología: «demencia\nrápidamente progresiva»\nalcalosis hipoK · ITU', FRA),
        ('19/05/2026', 'Alta a residencia\ndependencia total', FRA),
        ('25–26/05/2026', 'Caída + TCE · TEP + TVP\nnódulo suprarrenal 3,3 cm\ncortisol 25,6 · ACTH 3,2', CIR),
    ]
    ax.plot([0.4, 11.6], [2.6, 2.6], color=GRI, lw=2)
    for i, (f, t, c) in enumerate(hitos):
        x = 0.5 + i * 1.88
        ax.add_patch(plt.Circle((x + 0.8, 2.6), 0.13, color=c, zorder=3))
        ax.text(x + 0.8, 3.0, f, ha='center', fontsize=12, fontweight='bold', color=c)
        caja(ax, x, 0.55, 1.75, 1.75, c, t, fs=11)
    ax.text(0.4, 4.05, '4 meses: de independiente a dependiente total', fontsize=15, color=CIR, fontweight='bold')
    pie(ax, 'Fuente: caso clínico [caso]', 12)
    guardar(fig, '02-cronologia', 'Cronología', 'Línea temporal del caso con los hitos clave.', 'El caso', '[caso]')


def r_sintomas_guia():
    fig, ax = lienzo()
    items = ['Deterioro conductual y\ncognitivo en 4 meses', 'Hipercortisolismo,\nalcalosis hipopotasémica\ncon renina y aldosterona bajas',
             'Diabetes de novo', 'TEP bilateral + TVP', 'Nódulo suprarrenal\nderecho de 3,3 cm, nuevo']
    pos = [(0.4, 3.3), (3.55, 3.3), (6.7, 3.3), (1.95, 1.0), (5.15, 1.0)]
    for (x, y), t in zip(pos, items):
        caja(ax, x, y, 2.9, 1.3, 'white', t, tc=TXT, fs=13, ec=CEL, lw=1.5)
    for x, y in ((3.35, 3.95), (6.5, 3.95), (4.95, 1.65)):
        ax.text(x, y, '+', fontsize=24, ha='center', va='center', color=MAG)
    ax.text(5, 2.75, '¿cinco problemas o uno?', ha='center', fontsize=16, color=CIR, style='italic')
    pie(ax, '[caso]')
    guardar(fig, '03-sintomas-guia', 'Síntomas guía', 'Los cinco hallazgos que hay que unir.', 'El caso', '[caso]')


def r_analitica(nombre, titulo, datos, color_map, desc):
    fig, ax = lienzo()
    n = len(datos)
    cols = 3 if n > 4 else n
    filas = math.ceil(n / cols)
    w = (9.2 - (cols - 1) * 0.3) / cols
    h = (4.9 - (filas - 1) * 0.3) / filas
    for i, (lab, val, nota) in enumerate(datos):
        r, c = divmod(i, cols)
        x = 0.4 + c * (w + 0.3)
        y = 5.2 - (r + 1) * h - r * 0.3
        col = color_map[i % len(color_map)]
        caja(ax, x, y, w, h, col, r=0.15)
        ax.text(x + w / 2, y + h * 0.62, val, ha='center', va='center', color='white', fontsize=34, fontweight='bold')
        ax.text(x + w / 2, y + h * 0.30, lab, ha='center', va='center', color='white', fontsize=14)
        ax.text(x + w / 2, y + h * 0.12, nota, ha='center', va='center', color='white', fontsize=9, alpha=0.9)
    pie(ax, '[caso] · sin unidades en el original')
    guardar(fig, nombre, titulo, desc, 'El caso', '[caso]')


def r_mecanismo():
    fig, ax = lienzo()
    caja(ax, 0.3, 3.9, 2.4, 1.1, CIR, 'Exceso de\ncortisol', fs=16, bold=True)
    caja(ax, 3.4, 3.9, 2.9, 1.1, MAG, '11β-HSD2 saturada\n(riñón)', fs=14)
    caja(ax, 3.4, 2.55, 2.9, 0.9, CLA, 'cortisol → cortisona\ninactiva (lo normal)', tc=TXT, fs=11)
    tachon(ax, 3.5, 2.65, 6.2, 3.35)
    caja(ax, 7.0, 3.9, 2.7, 1.1, FRA, 'Receptor\nmineralocorticoide', fs=14)
    flecha(ax, 2.7, 4.45, 3.4, 4.45, CIR)
    flecha(ax, 6.3, 4.45, 7.0, 4.45, CIR)
    efectos = [('Reabsorción de Na⁺\n→ HTA', AZU), ('Pérdida de K⁺\n→ hipopotasemia', FRA), ('Pérdida de H⁺\n→ alcalosis', MAG),
               ('Renina ↓ · aldosterona ↓\n(«pseudohiperaldosteronismo»)', CIR)]
    ax.plot([8.35, 8.35], [3.9, 2.1], color=GRI, lw=1.4)
    ax.plot([1.4, 8.55], [2.1, 2.1], color=GRI, lw=1.4)
    for i, (t, c) in enumerate(efectos):
        x = 0.3 + i * 2.38
        caja(ax, x, 0.55, 2.2, 1.25, c, t, fs=12)
        flecha(ax, x + 1.1, 2.1, x + 1.1, 1.8, GRI, lw=1.4)
    pie(ax, 'Mecanismo: REF-005, REF-042 · pseudohiperaldosteronismo: REF-039, REF-041')
    guardar(fig, '06-mecanismo-11bhsd2', 'Mecanismo de la hipopotasemia', 'Cómo el cortisol en exceso actúa como mineralocorticoide.', 'Fisiopatología', 'REF-005, REF-039, REF-041, REF-042')


def r_fisiopatologia():
    fig, ax = lienzo()
    cx, cy = 5, 2.75
    ax.add_patch(plt.Circle((cx, cy), 1.05, color=CIR))
    ax.text(cx, cy + 0.15, 'Cortisol', ha='center', va='center', color='white', fontsize=20, fontweight='bold')
    ax.text(cx, cy - 0.3, 'autónomo', ha='center', va='center', color='white', fontsize=13)
    efectos = [('ACTH suprimida', GRI), ('HipoK + alcalosis\nrenina ↓', FRA), ('DM de novo', MAG), ('Debilidad · caídas', AZU),
               ('Conducta · deterioro\ncognitivo', MAG), ('TVP → TEP', FRA), ('Infecciones\nlinfopenia', CEL), ('HTA', AZU)]
    for i, (t, c) in enumerate(efectos):
        a = math.pi / 2 - i * 2 * math.pi / len(efectos)
        x, y = cx + 3.5 * math.cos(a), cy + 2.0 * math.sin(a)
        flecha(ax, cx + 1.1 * math.cos(a), cy + 1.05 * math.sin(a), x - 0.75 * math.cos(a), y - 0.4 * math.sin(a), GRI, lw=1.3)
        caja(ax, x - 1.0, y - 0.37, 2.0, 0.74, c, t, fs=11.5)
    pie(ax, 'Desarrollo y citas en el diagnóstico final')
    guardar(fig, '07-fisiopatologia', 'El síndrome unificador', 'Un exceso de cortisol y sus consecuencias en el paciente.', 'Fisiopatología')


CATS = [('Causas\ninfecciosas', 1.6, 4.3), ('Causas\nautoinmunes', 5.0, 4.6), ('Causas\ntumorales', 8.3, 4.3),
        ('Causas endocrino-\nmetabólicas', 2.2, 2.75), ('Causas\nvasculares', 7.8, 2.75),
        ('Causas\ngenéticas', 1.6, 1.1), ('Causas\nfarmacológicas', 5.0, 0.9), ('Causas neurológicas\n/ funcionales', 8.3, 1.1)]


def r_mapa(tachado):
    fig, ax = lienzo()
    for t, x, y in CATS:
        ax.text(x, y, t, ha='center', va='center', fontsize=17, color=TXT)
    ax.text(5, 2.75, '¿Qué produce el\nexceso de cortisol?' if tachado else 'Síndrome de Cushing\nACTH-independiente', ha='center', va='center', fontsize=14, color=MAG, style='italic')
    if tachado:
        for t, x, y in CATS:
            if 'endocrino' in t or 'tumorales' in t:
                ovalo(ax, x, y, 2.7, 1.25)
            else:
                tachon(ax, x - 1.1, y - 0.35, x + 1.1, y + 0.35)
    nombre = '09-mapa-categorias-tachado' if tachado else '08-mapa-categorias'
    titulo = 'Mapa de categorías (tachado)' if tachado else 'Mapa de categorías'
    desc = ('Descartes tachados a mano alzada y supervivientes en óvalo: endocrina y tumoral.' if tachado
            else 'Las ocho categorías etiológicas, antes de descartar.')
    guardar(fig, nombre, titulo, desc, 'Diferencial')


def llave(ax, x, y1, y2, ancho=0.18):
    ym = (y1 + y2) / 2
    ax.plot([x + ancho, x, x, x - ancho / 2, x, x, x + ancho],
            [y1, y1 - 0.05, ym + 0.08, ym, ym - 0.08, y2 + 0.05, y2], color=TXT, lw=1.3)


def r_submapa(tachado):
    fig, ax = lienzo()
    grupos = [('Cortical', 4.2, ['Adenoma productor de cortisol', 'Carcinoma adrenocortical'], [False, False]),
              ('No cortical', 2.55, ['Metástasis (próstata)', 'Feocromocitoma', 'Mielolipoma / hematoma'], [True, True, True]),
              ('Ectópico', 0.9, ['ACTH ectópica (próstata NE)'], [True])]
    ax.text(0.25, 2.75, 'Tumoral', fontsize=22, va='center', color=CIR, fontweight='bold')
    for g, y, items, desc in grupos:
        ax.text(3.05, y, g, fontsize=16, va='center', ha='right')
        h = 0.42 * (len(items) - 1) + 0.3
        llave(ax, 3.3, y + h / 2, y - h / 2)
        for i, (it, d) in enumerate(zip(items, desc)):
            yy = y + h / 2 - 0.15 - i * 0.42
            ax.text(3.65, yy, it, fontsize=15, va='center')
            if tachado and d:
                tachon(ax, 3.55, yy - 0.05, 3.65 + 0.115 * len(it), yy + 0.08, lw=2.6)
        if tachado and g != 'Cortical':
            tachon(ax, 1.95, y - 0.2, 3.1, y + 0.2, lw=2.6)
    if tachado:
        ovalo(ax, 5.75, 4.2, 4.7, 1.15)
    nombre = '11-submapa-tumoral-tachado' if tachado else '10-submapa-tumoral'
    guardar(fig, nombre, 'Causas tumorales' + (' (tachado)' if tachado else ''),
            'Sub-mapa con llaves de las causas tumorales' + ('; sobrevive el tumor cortical.' if tachado else '.'), 'Diferencial')


def r_hipok():
    fig = plt.figure(figsize=(10, 5.625), facecolor='white')
    ax = fig.add_axes([0.1, 0.16, 0.55, 0.72])
    vals = [8.3, 8.1, 81.3]
    labs = ['Cushing suprarrenal\nbenigno', 'Cushing por\nadenoma (n=346)', 'Cushing por\ncarcinoma']
    bars = ax.bar(labs, vals, color=[GRI, GRI, FRA], width=0.6)
    for b, v in zip(bars, vals):
        ax.text(b.get_x() + b.get_width() / 2, v + 2, f'{v:.1f} %'.replace('.', ','), ha='center', fontsize=16, fontweight='bold')
    ax.set_ylim(0, 100); ax.set_ylabel('Pacientes con hipopotasemia (%)')
    for s in ('top', 'right'):
        ax.spines[s].set_visible(False)
    fig.text(0.70, 0.62, 'Nuestro paciente', fontsize=16, color=CIR, fontweight='bold')
    fig.text(0.70, 0.48, 'alcalosis hipopotasémica\nrepetida desde abril', fontsize=14, color=TXT)
    fig.text(0.70, 0.30, '→ empuja hacia un\nhipercortisolismo intenso\no un carcinoma', fontsize=14, color=FRA)
    fig.text(0.98, 0.03, 'REF-103 (benigno vs carcinoma; muestra pequeña) · REF-104 (346 adenomas)', ha='right', fontsize=8, color=GRI)
    guardar(fig, '12-hipopotasemia-adenoma-vs-carcinoma', 'Hipopotasemia: adenoma frente a carcinoma',
            'Frecuencia de hipopotasemia en el Cushing por adenoma y por carcinoma.', 'Adenoma vs carcinoma', 'REF-103, REF-104')


def r_crecimiento():
    fig = plt.figure(figsize=(10, 5.625), facecolor='white')
    ax = fig.add_axes([0.27, 0.18, 0.68, 0.7])
    ax.set_xscale('log'); ax.set_xlim(0.1, 40)
    filas = [('Adenoma\n(media 1,0; rango 0,3–2,8)', 0.3, 2.8, 1.0, GRI),
             ('Adenoma atípico\n(mediana 0,3; RIC 0–2,3)', 0.1, 2.3, 0.3, GRI),
             ('Nuestro paciente\n(mínimo desde 2016)', 2.3, 3.3, None, CIR),
             ('Carcinoma\n(mediana 12,9; RIC 3,5–22)', 3.5, 22, 12.9, FRA)]
    for i, (lab, a, b, m, c) in enumerate(filas):
        y = 3 - i
        ax.plot([a, b], [y, y], color=c, lw=9, solid_capstyle='round')
        if m:
            ax.plot(m, y, 'o', color='white', ms=9, mec=c, mew=2.5)
    ax.axvline(2.68, color=MAG, ls='--', lw=1.5)
    ax.text(2.75, 3.45, 'corte de malignidad\n2,68 mm/año', color=MAG, fontsize=11, va='top')
    ax.set_yticks(range(4)); ax.set_yticklabels([f[0] for f in filas][::-1], fontsize=12)
    ax.set_ylim(-0.6, 3.6); ax.set_xlabel('Crecimiento (mm/año, escala logarítmica)')
    ax.set_xticks([0.1, 0.3, 1, 3, 10, 30]); ax.set_xticklabels(['0,1', '0,3', '1', '3', '10', '30'])
    for s in ('top', 'right'):
        ax.spines[s].set_visible(False)
    fig.text(0.98, 0.03, 'REF-099, REF-100 · paciente: 33 mm en ≤10 años, cálculo propio [razonamiento no verificado]', ha='right', fontsize=8, color=GRI)
    guardar(fig, '13-crecimiento-nodulo', 'Velocidad de crecimiento', 'Adenoma, carcinoma y el mínimo exigible a nuestro nódulo.', 'Adenoma vs carcinoma', 'REF-099, REF-100')


def r_tamano():
    fig, ax = lienzo()
    ax2 = fig.add_axes([0.05, 0.12, 0.45, 0.8])
    ax2.pie([4, 96], colors=[FRA, CLA], startangle=90, counterclock=False, wedgeprops=dict(width=0.32))
    ax2.text(0, 0, '~4 %', ha='center', va='center', fontsize=34, fontweight='bold', color=FRA)
    ax.text(5.4, 3.6, 'de los carcinomas localizados\nmide menos de 4 cm', fontsize=18, color=TXT, va='center')
    ax.text(5.4, 2.1, 'Nuestro nódulo: 3,3 cm', fontsize=18, color=CIR, fontweight='bold')
    ax.text(5.4, 1.4, 'El tamaño es el principal argumento\na favor del adenoma', fontsize=14, color=GRI)
    pie(ax, 'REF-102')
    guardar(fig, '14-tamano-carcinoma', 'El tamaño juega a favor del adenoma', 'Proporción de carcinomas localizados de menos de 4 cm.', 'Adenoma vs carcinoma', 'REF-102')


def r_balanza():
    fig, ax = lienzo()
    ax.text(2.5, 5.0, 'ADENOMA', ha='center', fontsize=20, color=GRI, fontweight='bold')
    ax.text(7.5, 5.0, 'CARCINOMA', ha='center', fontsize=20, color=FRA, fontweight='bold')
    izq = ['3,3 cm (lo típico del adenoma)', 'Es lo más frecuente']
    der = ['Nuevo desde 2016: ≥2,3–3,3 mm/año', 'HipoK: ~81 % frente a ~8 %', 'Clínica instaurada en ~4 meses']
    for i, t in enumerate(izq):
        caja(ax, 0.4, 3.7 - i * 1.05, 4.2, 0.8, GRI, t, fs=13)
    for i, t in enumerate(der):
        caja(ax, 5.4, 3.7 - i * 1.05, 4.2, 0.8, FRA, t, fs=13)
    ax.text(5, 0.45, '«Probable por tamaño, improbable por comportamiento»', ha='center', fontsize=16, color=CIR, style='italic')
    pie(ax, 'REF-035, REF-099, REF-100, REF-102, REF-103, REF-003')
    guardar(fig, '15-balanza-adenoma-carcinoma', 'Adenoma o carcinoma', 'Qué datos inclinan a cada lado.', 'Adenoma vs carcinoma', 'REF-003, REF-035, REF-099, REF-100, REF-102, REF-103')


def r_arbol():
    fig, ax = lienzo()
    caja(ax, 3.6, 4.55, 2.8, 0.75, CIR, 'DST 1 mg (estable)', fs=14, bold=True)
    ramas = [('≤ 1,8 µg/dL', 'Sin exceso de cortisol\n→ rival A (Hickam)', GRI),
             ('1,9 – 5 µg/dL', 'MACS → rival B\nla hipoK necesita otra causa', CEL),
             ('> 5 µg/dL', 'Hipercortisolismo\nautónomo → síndrome', MAG)]
    for i, (u, t, c) in enumerate(ramas):
        x = 0.3 + i * 3.3
        flecha(ax, 5, 4.55, x + 1.5, 3.55, GRI)
        ax.text(x + 1.5 + (0.55 if i == 1 else 0), 3.72, u, ha='center', fontsize=12, fontweight='bold', color=c)
        caja(ax, x, 2.6, 3.0, 0.9, c, t, fs=12.5)
    flecha(ax, 8.1, 2.6, 6.6, 1.65, GRI)
    flecha(ax, 8.1, 2.6, 8.6, 1.65, GRI)
    caja(ax, 5.0, 0.55, 2.6, 1.05, AZU, '≤10 HU, homogéneo,\nprecursores normales\n→ adenoma', fs=10.5)
    caja(ax, 7.7, 0.55, 2.0, 1.05, FRA, '>10 HU o precursores\naltos → carcinoma:\ncomité, sin biopsia', fs=10)
    ax.text(3.2, 1.1, 'TC sin contraste\n+ precursores', ha='center', fontsize=13, color=TXT)
    pie(ax, 'Umbrales: REF-020, REF-031')
    guardar(fig, '16-arbol-dst', 'Qué hacer con cada resultado', 'Árbol de decisión según la supresión con 1 mg de dexametasona.', 'Prueba diagnóstica', 'REF-020, REF-031')


def r_respuesta():
    fig, ax = lienzo()
    ax.add_patch(Rectangle((0, 0), 3.4, 5.625, color=CIR))
    ax.text(1.7, 2.8, 'PRUEBA\nDIAGNÓSTICA', ha='center', va='center', color='white', fontsize=24, fontweight='bold')
    ax.text(3.9, 4.3, 'TC suprarrenal sin contraste', fontsize=20, color=CIR, fontweight='bold')
    ax.text(3.9, 3.7, '(con lavado si es indeterminado)', fontsize=14, color=GRI)
    ax.text(3.9, 3.0, '+', fontsize=24, color=MAG)
    ax.text(3.9, 2.35, 'Supresión con 1 mg de dexametasona', fontsize=20, color=CIR, fontweight='bold')
    ax.text(3.9, 1.75, 'en situación estable, con dexametasona sérica', fontsize=14, color=GRI)
    ax.text(3.9, 0.8, 'En la misma extracción: ACTH con unidades,\nDHEA-S, 11-desoxicortisol y DOC', fontsize=13, color=TXT)
    pie(ax, 'REF-020 · prueba-diagnostica.md')
    guardar(fig, '17-respuesta-prueba', 'La respuesta: prueba diagnóstica', 'Tarjeta con la prueba que proponemos.', 'Prueba diagnóstica', 'REF-020')


def r_unidades():
    fig, ax = lienzo()
    cab = ['Escenario', 'Cortisol', 'ACTH', 'Renina', 'Lectura']
    filas = [('A · el más verosímil', 'µg/dL', 'pg/mL', 'concentración', 'ACTH suprimida · renina baja → refuerza'),
             ('B', 'nmol/L', 'pg/mL', 'concentración', 'cortisol 25,6 nmol/L sería bajísimo: incoherente'),
             ('C', 'µg/dL', 'pg/mL', 'actividad (ng/mL/h)', 'renina 3,1 no baja → cae el pilar del eje'),
             ('D', 'µg/dL', 'pmol/L', 'concentración', 'ACTH ≈14,5 pg/mL indeterminada → reabre ectópico')]
    xs = [0.3, 2.45, 3.6, 4.75, 6.35]
    ws = [2.1, 1.1, 1.1, 1.55, 3.35]
    for j, t in enumerate(cab):
        caja(ax, xs[j], 4.55, ws[j], 0.6, CIR, t, fs=12, r=0.06)
    for i, f in enumerate(filas):
        y = 3.65 - i * 0.95
        for j, t in enumerate(f):
            col = (CLA if i else '#E3EEF4')
            caja(ax, xs[j], y, ws[j], 0.8, col, t, tc=TXT, fs=10.5 if j == 4 else 11.5, r=0.06)
    pie(ax, 'Línea 01, tabla de escenarios · REF-124, REF-125 · escenario B: [razonamiento no verificado]')
    guardar(fig, '18-escenarios-unidades', 'Escenarios de unidades', 'Cómo cambia la lectura según las unidades del laboratorio.', 'Prueba diagnóstica', 'REF-124, REF-125')


def r_favor_contra(nombre, titulo, favor, contra, estado, color_estado, fuente):
    fig, ax = lienzo()
    banda_titulo(ax, titulo)
    ax.text(0.5, 4.1, '✓  A favor', color=VERDE, fontsize=16, fontweight='bold')
    for i, t in enumerate(favor):
        ax.text(0.75, 3.65 - i * 0.42, '–  ' + t, fontsize=12.5, va='top')
    y0 = 3.55 - len(favor) * 0.42 - 0.2
    ax.text(0.5, y0, '✗  En contra', color=FRA, fontsize=16, fontweight='bold')
    for i, t in enumerate(contra):
        ax.text(0.75, y0 - 0.45 - i * 0.42, '–  ' + t, fontsize=12.5, va='top')
    caja(ax, 7.6, 3.6, 2.0, 0.6, color_estado, estado, fs=13, bold=True, r=0.3)
    pie(ax, fuente)
    guardar(fig, nombre, titulo, f'Diapositiva tipo «a favor / en contra»: {estado}.', 'A favor / en contra', fuente)


def r_rivales():
    fig, ax = lienzo()
    riv = [('A · Hickam', 'incidentaloma + estrés del TEP\n+ demencia neurodegenerativa\n+ hipoK de otra causa\n→ cae (queda Hickam parcial)', GRI),
           ('B · MACS', 'secreción leve que contribuye\npero no explica la hipoK\n→ debilitada', CEL),
           ('C · Exógeno', 'corticoide no declarado o\nartefacto del inmunoensayo\n→ viva: excluir por escrito', MAG),
           ('D · Próstata', 'PSA 0,38 tras prostatectomía\n→ problema paralelo,\nno causa del Cushing', FRA)]
    for i, (t, d, c) in enumerate(riv):
        x = 0.3 + (i % 2) * 4.8
        y = 2.95 - (i // 2) * 2.45
        caja(ax, x, y, 4.5, 2.15, c, r=0.15)
        ax.text(x + 0.25, y + 1.7, t, color='white', fontsize=17, fontweight='bold')
        ax.text(x + 0.25, y + 0.95, d, color='white', fontsize=12.5, va='center', linespacing=1.3)
    pie(ax, 'revision-adversarial.md · REF-114, REF-115')
    guardar(fig, '25-hipotesis-rivales', 'Hipótesis rivales', 'Las cuatro alternativas que la defensa debe nombrar antes que el tribunal.', 'Diferencial', 'REF-114, REF-115')


def r_tep():
    fig, ax = lienzo()
    caja(ax, 3.6, 2.2, 2.8, 1.2, FRA, 'TVP → TEP\nbilateral', fs=17, bold=True)
    factores = [('Ingreso reciente\n(ITU)', 0.4, 4.2), ('Edad · dependencia\ninmovilidad', 0.4, 2.3), ('Hipercortisolismo\nprotrombótico', 0.4, 0.4),
                ('Síncope + TCE', 7.3, 3.3, ), ('Sobrecarga VD\nVD/VI 1,18', 7.3, 1.3)]
    for t, x, y in factores[:3]:
        caja(ax, x, y, 2.4, 1.0, MAG if 'cortisol' in t else GRI, t, fs=12)
        flecha(ax, x + 2.4, y + 0.5, 3.6, 2.8, GRI)
    for t, x, y in factores[3:]:
        caja(ax, x, y, 2.4, 1.0, CIR, t, fs=12)
        flecha(ax, 6.4, 2.8, x, y + 0.5, GRI)
    ax.text(5, 4.9, 'TEV multifactorial', ha='center', fontsize=18, color=CIR, fontweight='bold')
    pie(ax, 'REF-073, REF-074, REF-079, REF-081 · [caso]')
    guardar(fig, '26-tep-multifactorial', 'El TEP es multifactorial', 'Desencadenantes y consecuencias del TEP.', 'Fisiopatología', 'REF-073, REF-074, REF-079, REF-081')


def r_debate():
    fig, ax = lienzo()
    banda_titulo(ax, 'Síndrome de Cushing… el debate es el sustrato')
    for i, t in enumerate(['Adenoma productor\nde cortisol\n(más probable)', 'Carcinoma\nadrenocortical\n(a excluir)', 'Colisión /\nmetástasis\n(muy improbable)']):
        doble_marco(ax, 0.4 + i * 3.15, 1.4, 2.95, 2.0, t, fs=15)
    guardar(fig, '27-debate-final', 'El debate final', 'Tarjetas de doble marco con los finalistas.', 'Diferencial')


def r_apuesta():
    fig, ax = lienzo()
    ax.add_patch(Rectangle((0, 0), 3.8, 5.625, color=CIR))
    ax.add_patch(Rectangle((0.4, 4.7), 3.0, 0.06, color='white'))
    ax.text(1.9, 3.0, 'MI APUESTA', ha='center', color='white', fontsize=30)
    ax.add_patch(Rectangle((4.3, 4.7), 5.3, 0.06, color=MAG))
    ax.text(4.3, 2.8, 'Síndrome de Cushing ACTH-independiente\npor un tumor corticosuprarrenal derecho,\nprobablemente un adenoma.\nSu comportamiento obliga a excluir\nun carcinoma adrenocortical.\n\nPrueba: DST 1 mg + TC sin contraste.',
            color=MAG, fontsize=15.5, va='center', linespacing=1.4)
    guardar(fig, '28-mi-apuesta', 'Mi apuesta', 'Diapositiva de cierre del razonamiento, en el estilo del caso 1.', 'Conclusión')


def r_manejo():
    fig, ax = lienzo()
    pasos = [('Ya', 'HBPM → apixabán hasta curar\ny 3 meses más · cotrimoxazol\nK con antagonista mineralocorticoide', CIR),
             ('Si Cushing por adenoma', 'Metirapona si hace falta\nadrenalectomía si la fragilidad\ny los objetivos lo permiten', MAG),
             ('Si sospecha de carcinoma', 'Comité experto\ncirugía en bloque\nsin biopsia', FRA)]
    for i, (t, d, c) in enumerate(pasos):
        x = 0.3 + i * 3.25
        caja(ax, x, 3.9, 3.0, 0.8, c, t, fs=14, bold=True)
        caja(ax, x, 1.2, 3.0, 2.5, CLA, d, tc=TXT, fs=14)
        if i < 2:
            flecha(ax, x + 3.0, 4.3, x + 3.25, 4.3, GRI)
    ax.text(5, 0.5, 'Se decide por la función, no por la edad', ha='center', fontsize=15, color=CIR, style='italic')
    pie(ax, 'manejo.md · REF-012, REF-138, REF-140, REF-177, REF-193')
    guardar(fig, '29-manejo', '¿Y qué haría?', 'Resumen del manejo según el resultado.', 'Conclusión', 'REF-012, REF-138, REF-140')


def r_pendiente():
    fig, ax = lienzo()
    banda_titulo(ax, 'Lo que no sabemos (y cómo lo sabríamos)')
    items = [('Unidades y hora de las hormonas', 'informe original del laboratorio'), ('Grado del hipercortisolismo', 'DST 1 mg en situación estable'),
             ('Sustrato del nódulo', 'TC sin contraste + precursores'), ('Corticoides exógenos', 'historia y hoja de administración'),
             ('Demencia', 'RM, LCR, EEG; reevaluar tras tratar')]
    for i, (a, b) in enumerate(items):
        y = 3.85 - i * 0.72
        caja(ax, 0.5, y, 4.4, 0.58, MAG if i % 2 == 0 else FRA, a, fs=13, ha='left')
        ax.text(5.1, y + 0.29, '→  ' + b, fontsize=13, va='center')
    guardar(fig, '30-lo-que-no-sabemos', 'Lo que no sabemos', 'Datos pendientes y la prueba que los resuelve.', 'Conclusión')


def r_transicion():
    fig, ax = lienzo()
    ax.add_patch(Rectangle((0, 0), 10, 5.625, color='#F2F2F2'))
    ax.add_patch(Rectangle((3.6, 1.0), 0.06, 3.6, color=MAG))
    ax.text(4.0, 2.8, 'SE RECIBEN\nPRUEBAS\nDIAGNÓSTICAS…', fontsize=38, color=TXT, va='center', linespacing=1.15)
    caja(ax, 0.7, 1.4, 2.6, 2.8, 'white', '[tu foto\no meme]', tc=GRI, fs=14, ec=CLA, lw=1.5)
    guardar(fig, '31-transicion', 'Transición', 'Diapositiva de transición con hueco para foto o meme, como en el caso 1.', 'Plantilla')


def r_signos():
    fig, ax = lienzo()
    filas = [('Plétora facial', 'no consta («normocoloración»)', False), ('Estrías rojo-vinosas', 'no consta', False),
             ('Hematomas fáciles', 'no consta', False), ('Miopatía proximal', 'no consta («fuerza conservada»)', False),
             ('Diabetes de novo', 'sí', True), ('HTA', 'sí', True), ('Hipopotasemia', 'sí', True),
             ('TEV (TEP + TVP)', 'sí', True), ('Conducta y deterioro cognitivo', 'sí', True), ('Infecciones (ITU)', 'sí', True)]
    ax.text(0.4, 5.15, 'Más discriminantes', fontsize=15, color=CIR, fontweight='bold')
    ax.text(5.3, 5.15, 'Comorbilidades y complicaciones', fontsize=15, color=CIR, fontweight='bold')
    for i, (t, v, ok) in enumerate(filas):
        x = 0.4 if i < 4 else 5.3
        y = 4.45 - (i if i < 4 else i - 4) * 0.68
        caja(ax, x, y, 4.3, 0.56, VERDE if ok else CLA, ('✓  ' if ok else '–  ') + t, tc='white' if ok else TXT, fs=13, ha='left', r=0.08)
        ax.text(x + 4.2, y + 0.28, v, ha='right', va='center', fontsize=10.5, color='white' if ok else GRI)
    ax.text(0.4, 1.25, 'En el anciano, el Cushing se presenta\npor sus complicaciones, no por su aspecto', fontsize=14, color=MAG, style='italic', va='top')
    pie(ax, 'Signos: REF-001, REF-159 · anciano: REF-011, REF-012 · [caso]')
    guardar(fig, '32-signos-cushing', 'Signos de Cushing en el caso', 'Qué rasgos del síndrome constan y cuáles no.', 'Fisiopatología', 'REF-001, REF-011, REF-012, REF-159')


def r_proporcion_acc():
    fig = plt.figure(figsize=(10, 5.625), facecolor='white')
    ax = fig.add_axes([0.32, 0.18, 0.4, 0.7])
    series = [('China, un centro', 4.4), ('Corea, nacional (operados)', 6.0), ('Dinamarca, poblacional', 25.0)]
    ax.barh([a for a, _ in series], [v for _, v in series], color=[GRI, GRI, FRA], height=0.55)
    for i, (_, v) in enumerate(series):
        ax.text(v + 0.6, i, f'{v:.1f} %'.replace('.', ','), va='center', fontsize=15, fontweight='bold')
    ax.set_xlim(0, 32); ax.set_xlabel('Carcinomas entre los Cushing suprarrenales (%)')
    for sp in ('top', 'right'):
        ax.spines[sp].set_visible(False)
    fig.text(0.76, 0.64, 'Pero a los 87 años…', fontsize=15, color=CIR, fontweight='bold')
    fig.text(0.76, 0.46, 'solo el 4,6 % de los\ncarcinomas tiene ≥80 años', fontsize=14, color=TXT)
    fig.text(0.76, 0.30, '→ adenoma más\nprobable', fontsize=14, color=VERDE)
    fig.text(0.98, 0.03, 'REF-104, REF-170, REF-169 (porcentajes: cálculo propio sobre sus cifras) · edad: REF-110', ha='right', fontsize=8, color=GRI)
    guardar(fig, '33-proporcion-carcinoma', 'Carcinoma entre los Cushing suprarrenales', 'Con el Cushing confirmado, cuánto pesa el carcinoma según la serie.', 'Adenoma vs carcinoma', 'REF-104, REF-110, REF-169, REF-170')


def r_gravedad():
    fig, ax = lienzo()
    banda_titulo(ax, '¿Es un Cushing grave?')
    crit = [('Cortisol sérico', '> 41 µg/dL', '25,6', False), ('Potasio', '< 3,0 mmol/L', '3,2', False),
            ('CLU', '> 5 × LSN', 'no consta', None), ('Complicaciones graves', 'TEV, infección, psiquiátricas', 'TEP bilateral', True)]
    for j, t in enumerate(['Criterio', 'Umbral de gravedad', 'Nuestro paciente']):
        caja(ax, 0.5 + j * 3.05, 3.8, 2.9, 0.55, CIR, t, fs=13, r=0.06)
    for i, (a, b, c, ok) in enumerate(crit):
        y = 3.05 - i * 0.68
        col = VERDE if ok else (CLA if ok is None else GRI)
        caja(ax, 0.5, y, 2.9, 0.56, CLA, a, tc=TXT, fs=12.5, r=0.06)
        caja(ax, 3.55, y, 2.9, 0.56, CLA, b, tc=TXT, fs=12, r=0.06)
        caja(ax, 6.6, y, 2.9, 0.56, col, c, tc='white' if ok is not None else TXT, fs=13, r=0.06, bold=True)
    ax.text(5, 0.35, 'No por bioquímica · sí por complicaciones', ha='center', fontsize=15, color=MAG, style='italic')
    pie(ax, 'REF-161, REF-162 · [caso]')
    guardar(fig, '34-gravedad', '¿Es un Cushing grave?', 'Criterios bioquímicos y clínicos de gravedad frente al paciente.', 'Fisiopatología', 'REF-161, REF-162')


def r_pegatinas():
    """Tachón y óvalo «a mano» en PNG transparente, para pegar sobre cualquier diapositiva."""
    # tachón
    fig = plt.figure(figsize=(6, 1.2)); fig.patch.set_alpha(0)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(0, 6); ax.set_ylim(0, 1.2); ax.axis('off')
    random.seed(3)
    for k, (lw, al) in enumerate(((7, 0.95), (3, 0.6))):
        xs = [0.15 + 5.7 * i / 60 for i in range(61)]
        ys = [0.25 + 0.7 * i / 60 + random.uniform(-0.04, 0.04) + 0.05 * k for i in range(61)]
        ax.plot(xs, ys, color=TACHON, lw=lw, alpha=al, solid_capstyle='round')
    fig.savefig(OUT / 'pegatina-tachon.png', dpi=200, transparent=True); plt.close(fig)
    # óvalo
    fig = plt.figure(figsize=(6, 3)); fig.patch.set_alpha(0)
    ax = fig.add_axes([0, 0, 1, 1]); ax.set_xlim(-3, 3); ax.set_ylim(-1.5, 1.5); ax.axis('off')
    t = [i / 200 * 2 * math.pi * 1.06 for i in range(201)]
    for k, lw in enumerate((5, 2.5)):
        xs = [(2.75 + 0.06 * k) * math.cos(a_ + 0.3) + random.uniform(-0.02, 0.02) for a_ in t]
        ys = [(1.25 - 0.05 * k) * math.sin(a_ + 0.3) + random.uniform(-0.02, 0.02) for a_ in t]
        ax.plot(xs, ys, color=CIR, lw=lw, alpha=0.9 if k == 0 else 0.6, solid_capstyle='round')
    fig.savefig(OUT / 'pegatina-ovalo.png', dpi=200, transparent=True); plt.close(fig)
    for f, t_, d in (('pegatina-tachon', 'Pegatina: tachón', 'Tachón rojo a mano alzada, fondo transparente: pégalo encima de lo descartado.'),
                     ('pegatina-ovalo', 'Pegatina: óvalo', 'Óvalo ciruela a mano alzada, fondo transparente: rodea lo que sobrevive.')):
        INDEX.append({'archivo': f, 'titulo': t_, 'descripcion': d, 'grupo': 'Plantilla', 'fuente': '', 'solo_png': True})


def escribir_pagina():
    """Hoja de recursos para la web: casos/<caso>/recursos.md (se regenera entera)."""
    grupos = []
    for r in INDEX:
        if r['grupo'] not in grupos:
            grupos.append(r['grupo'])
    md = ['# Hoja de recursos', '',
          '> Imágenes listas para la presentación, con la paleta y la tipografía de la [plantilla](../../plantilla-presentacion.md). '
          'Cada una está en **PNG (200 ppp)** para pegar en la diapositiva y en **SVG** para editar. '
          f'Carpeta: `{CASE.name}/imagenes/` · se regeneran con `scripts/recursos.py`. '
          f'**{len(INDEX)} recursos.**', '']
    for g in grupos:
        md += [f'## {g}', '']
        for r in [x for x in INDEX if x['grupo'] == g]:
            f = r['archivo']
            f_ = r['fuente']
            fuente = (f" · Fuente: [ref: {f_}]" if f_.startswith('REF') else f" · Fuente: {f_}") if f_ else ''
            md += [f"### {r['titulo']}", '', f"![{r['titulo']}](imagenes/{f}.png)", '',
                   f"{r['descripcion']}{fuente} · [PNG](imagenes/{f}.png ':ignore')" + ('' if r.get('solo_png') else f" · [SVG](imagenes/{f}.svg ':ignore')"), '']
    (CASE / 'recursos.md').write_text('\n'.join(md))


def main():
    r_paleta(); r_banda_ejemplo(); r_cronologia(); r_sintomas_guia()
    r_analitica('04-analitica-hormonal', 'Estudio hormonal',
                [('Cortisol', '25,6', 'ACTH baja'), ('ACTH', '3,2', '¿pg/mL?'), ('Aldosterona', '1', 'baja'),
                 ('Renina', '3,1', 'baja pese a IECA'), ('Potasio', '3,2', 'hipopotasemia'), ('Metanefrinas', 'normales', 'feocromocitoma improbable')],
                [CIR, MAG, FRA, AZU, CEL, GRI], 'Tarjetas con los valores hormonales y el potasio.')
    r_analitica('05-analitica-tep', 'Gravedad del TEP',
                [('SatO₂ basal', '80 %', 'con VMK 97 %'), ('Troponina I', '1348', ''), ('NT-proBNP', '3752', ''),
                 ('Dímero D', '6721', ''), ('Lactato', '4,2', 'gasometría venosa'), ('VD/VI', '1,18', 'angio-TC')],
                [FRA, CIR, MAG, AZU, CEL, GRI], 'Datos de gravedad del TEP.')
    r_mecanismo(); r_fisiopatologia()
    r_mapa(False); r_mapa(True); r_submapa(False); r_submapa(True)
    r_hipok(); r_crecimiento(); r_tamano(); r_balanza()
    r_arbol(); r_respuesta(); r_unidades()
    r_favor_contra('19-fc-cushing', 'Endocrino-metabólica: síndrome de Cushing',
                   ['Cortisol 25,6 con ACTH 3,2', 'HipoK con renina y aldosterona bajas pese a IECA', 'DM de novo, debilidad, TEV, deterioro', 'Confirmado por el equipo responsable [clínico]'],
                   ['Sin plétora, estrías ni hematomas (habitual en el anciano)', 'Grado por documentar: K 3,2 y glucosa 91 en este ingreso'], 'CONFIRMADO', VERDE,
                   'REF-003, REF-005, REF-011, REF-012, REF-048')
    r_favor_contra('20-fc-adenoma', 'Tumoral: adenoma productor de cortisol',
                   ['3,3 cm: tamaño típico del Cushing por adenoma', 'Lo más frecuente'],
                   ['Nódulo nuevo desde 2016: crecimiento atípico', 'HipoK en solo ~8 % de los Cushing por adenoma', 'Clínica en meses, no en años'],
                   'REFORZADA', VERDE, 'REF-035, REF-099, REF-100, REF-104')
    r_favor_contra('21-fc-carcinoma', 'Tumoral: carcinoma adrenocortical',
                   ['Lesión nueva y crecimiento ≥2,3 mm/año', 'HipoK en ~81 % de los Cushing por carcinoma', 'Instauración en ~4 meses'],
                   ['Solo ~4 % de los carcinomas localizados mide <4 cm', 'Solo el 4,6 % de los carcinomas tiene ≥80 años'],
                   'A EXCLUIR', AZU, 'REF-100, REF-102, REF-103, REF-110')
    r_favor_contra('22-fc-ectopico', 'Tumoral: Cushing ectópico (ACTH)',
                   ['La hipoK es más frecuente en el ectópico', 'Antecedente de cáncer de próstata'],
                   ['ACTH 3,2 suprimida (si son pg/mL)', 'Cáncer en remisión desde 1997, sin castración'],
                   'DESCARTADA', FRA, 'REF-004, REF-017, REF-124')
    r_favor_contra('23-fc-hiperaldosteronismo', 'Endocrino: hiperaldosteronismo primario',
                   ['HTA + hipopotasemia + masa suprarrenal'],
                   ['Aldosterona 1: lo contrario de un hiperaldosteronismo', 'El IECA subiría la renina, no la bajaría'],
                   'DESCARTADA', FRA, 'REF-041, REF-048')
    r_favor_contra('24-fc-farmacologica', 'Farmacológica: hipopotasemia por fármacos',
                   ['Se atribuyó a fármacos en abril y mayo [caso]'],
                   ['Ningún fármaco listado da hipoK con renina baja', 'Los diuréticos darían renina alta', 'La hipoK la explica el Cushing (sí: excluir corticoides)'],
                   'DESCARTADA', FRA, 'REF-039, REF-040, REF-048')
    r_rivales(); r_tep(); r_debate(); r_apuesta(); r_manejo(); r_pendiente(); r_transicion()
    r_signos(); r_proporcion_acc(); r_gravedad(); r_pegatinas()
    (OUT / 'recursos.json').write_text(json.dumps(INDEX, ensure_ascii=False, indent=1))
    escribir_pagina()
    print(f'✓ {len(INDEX)} recursos en {OUT}')


main()
