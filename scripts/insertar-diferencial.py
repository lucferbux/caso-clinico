#!/usr/bin/env python3
"""Inserta el diferencial completo por categorías en la presentación de trabajo del caso 2.

NO modifica ninguna diapositiva existente: clona el estilo de la diapositiva modelo
(«a favor / en contra», diseño HIPÓTESIS) y crea, por categoría, un sub-mapa, una
diapositiva por hipótesis y el sub-mapa tachado. Todo se inserta detrás de la diapositiva
del mapa de categorías y se guarda en un fichero NUEVO.

Uso:
  ~/.venvs/casos/bin/python scripts/insertar-diferencial.py ENTRADA.pptx SALIDA.pptx \
      --modelo 22 --despues 19 --pegatinas DIR_CON_pegatina-*.png
"""
import argparse
import copy
import io
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

CIR, MAG, FRA, GRI, AZU, TXT, VERDE = (RGBColor.from_string(h) for h in ('4D1434', '903163', 'B2324B', '969FA7', '40619D', '3D3D3D', '2E7D4F'))
ESTADOS = {  # texto de la píldora, color, marca en el sub-mapa tachado
    'DESCARTADA': (FRA, 'tachon'), 'DEBILITADA': (MAG, 'tachon'), 'SOBREVIVE': (VERDE, 'ovalo'),
    'MECANISMO': (VERDE, 'ovalo'), 'EXCLUIR': (AZU, None), 'CONSECUENCIA': (GRI, None),
}

# ------------------------------------------------------------------ contenido
# Cada hipótesis: título, a favor, en contra, estado, fuentes. Datos del caso de case-clinic.md;
# literatura con su REF del registro del caso (referencias.md).
CATEGORIAS = [
    ('INFECCIOSAS', 'Causas infecciosas', 'icono-virus', [
        ('TUBERCULOSIS / MICOSIS SUPRARRENAL',
         ['Granulomas hepáticos calcificados', 'Nódulo suprarrenal nuevo'],
         ['TB y micosis afectan ambas suprarrenales y dan insuficiencia, no exceso', 'Cortisol alto con ACTH baja', 'Afebril, sin síndrome constitucional'],
         'DESCARTADA', 'REF-062, REF-063 · [caso]'),
        ('ENCEFALOPATÍA SÉPTICA (ITU)',
         ['ITU durante el ingreso de mayo', 'PCR 25,5'],
         ['PCT 0,03', 'Deterioro progresivo de 4 meses, no un delirium agudo', 'No explica hipoK, DM ni nódulo'],
         'DESCARTADA', '[caso] · [razonamiento clínico — no verificado]'),
        ('ENFERMEDAD PRIÓNICA (ECJ)',
         ['4 meses de deterioro caben en una ECJ'],
         ['No explica hipoK, DM, TEP ni el nódulo', 'Falta RM con difusión y LCR (RT-QuIC)'],
         'DEBILITADA', 'REF-082'),
    ]),
    ('AUTOINMUNES', 'Causas autoinmunes', 'icono-escudo', [
        ('ENCEFALITIS AUTOINMUNE / PARANEOPLÁSICA',
         ['Causa tratable de demencia rápidamente progresiva', 'Antecedente oncológico'],
         ['No explica hipoK con renina baja, DM ni nódulo', 'Falta LCR y anticuerpos antineuronales'],
         'DEBILITADA', 'REF-071, REF-082'),
        ('DISFUNCIÓN TIROIDEA',
         ['TSH 0,44, en el límite bajo'],
         ['TSH dentro de la normalidad', 'El propio Cushing puede bajar la TSH', 'No explica el resto del cuadro'],
         'DESCARTADA', 'REF-070 · [caso]'),
        ('SÍNDROME ANTIFOSFOLÍPIDO',
         ['TEP bilateral + TVP'],
         ['Desencadenante hospitalario suficiente', 'No explica hipoK, DM, deterioro ni nódulo'],
         'DESCARTADA', 'REF-081 · [razonamiento clínico — no verificado]'),
        ('ADRENALITIS AUTOINMUNE',
         ['Afectación suprarrenal'],
         ['Destruye la corteza: da insuficiencia, no exceso de cortisol', 'Nódulo unilateral, no atrofia'],
         'DESCARTADA', '[razonamiento clínico — no verificado]'),
    ]),
    ('TUMORALES', 'Causas tumorales', 'icono-lazo', [
        ('TUMOR CORTICOSUPRARRENAL PRODUCTOR DE CORTISOL',
         ['Nódulo suprarrenal derecho de 3,3 cm, nuevo desde 2016', 'Cortisol 25,6 con ACTH 3,2', 'HipoK, DM, debilidad y TEV'],
         ['Falta caracterizarlo: densidad sin contraste y precursores'],
         'SOBREVIVE', 'REF-003, REF-020 · [caso] — adenoma frente a carcinoma, más adelante'),
        ('METÁSTASIS SUPRARRENAL (PRÓSTATA)',
         ['Adenocarcinoma de próstata intervenido en 1997', 'PSA 0,38 tras la cirugía: no es «remisión»'],
         ['Una metástasis no produce cortisol', 'La suprarrenal es un destino poco frecuente del cáncer de próstata', 'Las metástasis suelen ser bilaterales'],
         'DEBILITADA', 'REF-114, REF-057, REF-058'),
        ('FEOCROMOCITOMA',
         ['Masa suprarrenal', 'HTA'],
         ['Metanefrinas normales: alta sensibilidad', 'No explica cortisol alto con ACTH baja'],
         'DESCARTADA', 'REF-055 · [caso]'),
        ('OTRAS MASAS: LINFOMA, MIELOLIPOMA, HEMATOMA',
         ['Nódulo suprarrenal indeterminado'],
         ['El linfoma suele ser bilateral y con LDH muy alta', 'El mielolipoma no produce cortisol', 'El nódulo es previo a la anticoagulación'],
         'DESCARTADA', 'REF-061, REF-060, REF-059'),
        ('TEV PARANEOPLÁSICO (CÁNCER OCULTO)',
         ['TEP + TVP', 'Antecedente oncológico'],
         ['Desencadenante hospitalario suficiente', 'No se recomienda un cribado extenso de cáncer oculto'],
         'DEBILITADA', 'REF-081, REF-078'),
    ]),
    ('ENDOCRINO-METABÓLICAS', 'Causas endocrino-metabólicas', 'icono-tubo', [
        ('SÍNDROME DE CUSHING',
         ['Cortisol alto con ACTH suprimida', 'HipoK con renina y aldosterona bajas', 'DM de novo, debilidad, TEV, deterioro'],
         ['Sin fenotipo clásico (habitual en el anciano)'],
         'SOBREVIVE', 'REF-003, REF-005, REF-011, REF-012 — se desarrolla a continuación'),
        ('HIPERALDOSTERONISMO PRIMARIO',
         ['HTA + hipopotasemia + masa suprarrenal'],
         ['Aldosterona 1 con renina baja: lo contrario', 'El IECA subiría la renina, no la bajaría'],
         'DESCARTADA', 'REF-049, REF-041, REF-048'),
        ('EXCESO MINERALOCORTICOIDE NO ALDOSTERÓNICO',
         ['HipoK con renina y aldosterona suprimidas', 'Pseudohiperaldosteronismo'],
         ['DOC o regaliz no explican la ACTH baja ni el nódulo', 'El cortisol que satura la 11β-HSD2 lo explica todo'],
         'MECANISMO', 'REF-040, REF-041, REF-042, REF-045'),
        ('DM2 DEL ANCIANO / HIPERGLUCEMIA DE ESTRÉS',
         ['Diabetes frecuente a esta edad'],
         ['La hiperglucemia de estrés es transitoria', 'Coincide en el tiempo con el resto del cuadro'],
         'DEBILITADA', 'REF-121 · [caso]'),
    ]),
    ('VASCULARES', 'Causas vasculares', 'icono-vasos', [
        ('TEP COMO CAUSA DEL SÍNCOPE',
         ['TEP bilateral con sobrecarga derecha', 'El TEP es frecuente en los síncopes ingresados'],
         ['Explica el síncope, no los 4 meses previos'],
         'CONSECUENCIA', 'REF-079, REF-080 · [caso]'),
        ('DEMENCIA VASCULAR / ICTUS',
         ['Edad, HTA y dislipemia'],
         ['TC sin lesiones agudas; retracción acorde con la edad', 'No explica hipoK, DM ni nódulo'],
         'DESCARTADA', '[caso]'),
        ('HEMORRAGIA / INFARTO SUPRARRENAL',
         ['Heparina durante el ingreso de mayo'],
         ['Da insuficiencia, no exceso de cortisol', 'Nódulo previo a la anticoagulación terapéutica'],
         'DESCARTADA', 'REF-059 · [caso]'),
    ]),
    ('GENÉTICAS', 'Causas genéticas', 'icono-adn', [
        ('LIDDLE / EXCESO APARENTE DE MINERALOCORTICOIDES',
         ['HTA + hipoK con renina y aldosterona bajas'],
         ['Debut habitual en la juventud; excepcional a los 87 años', 'No explica la ACTH baja ni el nódulo'],
         'DESCARTADA', 'REF-047, REF-046'),
        ('CUSHING SUPRARRENAL HEREDITARIO',
         ['Existen formas genéticas de Cushing suprarrenal'],
         ['Suelen ser bilaterales y en jóvenes', 'Nódulo unilateral a los 87 años'],
         'DESCARTADA', 'REF-072 · [razonamiento clínico — no verificado]'),
    ]),
    ('FARMACOLÓGICAS', 'Causas farmacológicas', 'icono-pastillas', [
        ('GLUCOCORTICOIDES EXÓGENOS',
         ['Reproducen un Cushing con ACTH baja', 'La prednisolona interfiere en el inmunoensayo de cortisol'],
         ['No constan en el tratamiento', 'La DM aparece antes del ingreso en Neurología'],
         'EXCLUIR', 'REF-001, REF-115 · [caso]'),
        ('HIPOPOTASEMIA POR FÁRMACOS',
         ['Se atribuyó a fármacos en abril y mayo'],
         ['Sin diuréticos; darían renina alta', 'El enalapril tiende a subir el potasio'],
         'DESCARTADA', 'REF-040, REF-051 · [caso]'),
        ('REGALIZ / FITOTERAPIA',
         ['Pseudohiperaldosteronismo descrito en ancianos'],
         ['No explica la ACTH baja, la DM ni el nódulo', 'No se ha preguntado'],
         'DEBILITADA', 'REF-044, REF-045'),
        ('PSICOFÁRMACOS (CLONAZEPAM, QUETIAPINA)',
         ['Benzodiacepinas en un anciano con deterioro'],
         ['Agravan, pero no explican una demencia', 'No explican el síndrome sistémico'],
         'DEBILITADA', 'REF-088 · [caso]'),
    ]),
    ('NEUROLÓGICAS', 'Causas neurológicas / funcionales', 'icono-cerebro', [
        ('DEMENCIA FRONTOTEMPORAL',
         ['Diagnóstico de Neurología en mayo'],
         ['TC sin atrofia frontotemporal', 'No explica hipoK, DM, TEV ni nódulo'],
         'DEBILITADA', 'REF-083 · [caso]'),
        ('ALZHEIMER DE EVOLUCIÓN RÁPIDA',
         ['Diagnóstico no priónico más frecuente de demencia rápida'],
         ['No explica el síndrome sistémico', 'Puede coexistir: Hickam parcial'],
         'DEBILITADA', 'REF-082'),
        ('ANSIEDAD / DEPRESIÓN (PSEUDO-CUSHING)',
         ['Diagnóstico de «ansiedad» en abril'],
         ['En la depresión la ACTH no está suprimida', 'No explica hipoK con renina baja'],
         'DESCARTADA', 'REF-122 · [caso]'),
    ]),
]

# ------------------------------------------------------------------ utilidades
NS_P = '{http://schemas.openxmlformats.org/presentationml/2006/main}'


def poner_texto(par, texto):
    """Deja un solo run con el texto, conservando el formato del primero."""
    runs = par.runs
    for r in runs[1:]:
        r._r.getparent().remove(r._r)
    runs[0].text = texto


def clonar_hipotesis(prs, modelo, titulo, favor, contra, estado, fuente):
    s = prs.slides.add_slide(modelo.slide_layout)
    for sh in list(s.shapes):
        sh._element.getparent().remove(sh._element)
    for sh in modelo.shapes:
        s.shapes._spTree.insert_element_before(copy.deepcopy(sh._element), 'p:extLst')
    # título
    tit = [sh for sh in s.placeholders if sh.placeholder_format.type == 1][0]
    poner_texto(tit.text_frame.paragraphs[0], titulo)
    if len(titulo) > 46:  # que quepa en una línea de la banda
        tit.text_frame.paragraphs[0].runs[0].font.size = Pt(22 if len(titulo) <= 62 else 19)
    # cuerpo a favor / en contra a partir de los párrafos del modelo
    body = [sh for sh in s.placeholders if sh.placeholder_format.type == 2][0]
    pars = body.text_frame.paragraphs
    i_c = next(i for i, p in enumerate(pars) if p.text.strip().startswith('✗'))
    hdr_f, item, hdr_c = pars[0]._p, pars[1]._p, pars[i_c]._p
    blanco = next((p._p for p in pars if not p.text.strip()), None)
    txBody = pars[0]._p.getparent()
    plantillas = [copy.deepcopy(x) for x in (hdr_f, item, hdr_c)] + [copy.deepcopy(blanco) if blanco is not None else None]
    for p in list(pars):
        txBody.remove(p._p)
    from pptx.text.text import _Paragraph
    def anadir(tpl, texto=None):
        el = copy.deepcopy(tpl)
        txBody.append(el)
        if texto is not None:
            poner_texto(_Paragraph(el, body.text_frame), texto)
    anadir(plantillas[0])
    for t in favor:
        anadir(plantillas[1], t)
    if plantillas[3] is not None:
        anadir(plantillas[3])
    anadir(plantillas[2])
    for t in contra:
        anadir(plantillas[1], t)
    # píldora de estado
    color, _ = ESTADOS[estado]
    pil = [sh for sh in s.shapes if not sh.is_placeholder and sh.has_text_frame and sh.text_frame.text.strip()][0]
    poner_texto(pil.text_frame.paragraphs[0], estado)
    pil.fill.solid(); pil.fill.fore_color.rgb = color
    # fuente
    tb = s.shapes.add_textbox(Inches(0.75), Inches(6.95), Inches(8.4), Inches(0.35))
    tb.text_frame.text = 'Fuente: ' + fuente
    tb.text_frame.paragraphs[0].runs[0].font.size = Pt(10)
    tb.text_frame.paragraphs[0].runs[0].font.color.rgb = GRI
    return s


SIGLAS = {'itu': 'ITU', 'ecj': 'ECJ', 'tev': 'TEV', 'tep': 'TEP', 'dm2': 'DM2', 'acth': 'ACTH', 'doc': 'DOC',
          'cushing': 'Cushing', 'liddle': 'Liddle', 'alzheimer': 'Alzheimer'}


def nombre_bonito(t):
    import re
    s_ = t.lower()
    s_ = re.sub(r'[a-záéíóúñ0-9]+', lambda m: SIGLAS.get(m.group(0), m.group(0)), s_)
    return s_[0].upper() + s_[1:]


def submapa(prs, layout_mapa, titulo, icono_blob, hipotesis, tachado, pegatinas):
    s = prs.slides.add_slide(layout_mapa)
    for ph in list(s.placeholders):
        if ph.placeholder_format.type == 1:
            ph.text_frame.text = titulo
        elif ph.placeholder_format.type != 13:
            ph._element.getparent().remove(ph._element)
    n = len(hipotesis)
    paso = min(0.85, 4.6 / n)
    alto = paso * n
    y0 = 1.55 + (5.3 - alto) / 2
    # icono de la categoría
    circ = s.shapes.add_shape(MSO_SHAPE.OVAL, Inches(0.9), Inches(y0 + alto / 2 - 0.7), Inches(1.4), Inches(1.4))
    circ.fill.solid(); circ.fill.fore_color.rgb = CIR; circ.line.fill.background()
    s.shapes.add_picture(io.BytesIO(icono_blob), Inches(1.15), Inches(y0 + alto / 2 - 0.45), Inches(0.9), Inches(0.9))
    # llave
    br = s.shapes.add_shape(MSO_SHAPE.LEFT_BRACE, Inches(2.75), Inches(y0), Inches(0.35), Inches(alto))
    br.fill.background(); br.line.color.rgb = TXT; br.line.width = Pt(1.5)
    for i, (t, _, _, estado, _) in enumerate(hipotesis):
        y = y0 + i * paso
        nombre = nombre_bonito(t)
        tb = s.shapes.add_textbox(Inches(3.3), Inches(y), Inches(9.0), Inches(paso))
        tf = tb.text_frame; tf.word_wrap = True; tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        tf.text = nombre
        r = tf.paragraphs[0].runs[0]; r.font.size = Pt(22 if n <= 4 else 20); r.font.color.rgb = TXT
        if tachado:
            color, marca = ESTADOS[estado]
            ancho = min(8.8, 0.15 * len(nombre) * (22 if n <= 4 else 20) / 20 + 0.4)
            if marca == 'tachon':
                s.shapes.add_picture(str(pegatinas / 'pegatina-tachon.png'), Inches(3.2), Inches(y + paso * 0.18), Inches(ancho), Inches(paso * 0.6))
            elif marca == 'ovalo':
                s.shapes.add_picture(str(pegatinas / 'pegatina-ovalo.png'), Inches(3.0), Inches(y - 0.12), Inches(ancho + 0.6), Inches(paso + 0.24))
            else:
                et = s.shapes.add_textbox(Inches(3.4 + ancho), Inches(y), Inches(2.6), Inches(paso))
                et.text_frame.vertical_anchor = MSO_ANCHOR.MIDDLE
                et.text_frame.text = '← ' + ('hay que excluirlo' if estado == 'EXCLUIR' else 'consecuencia, no causa')
                rr = et.text_frame.paragraphs[0].runs[0]; rr.font.size = Pt(16); rr.font.italic = True; rr.font.color.rgb = color
    return s


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('entrada'); ap.add_argument('salida')
    ap.add_argument('--modelo', type=int, default=22); ap.add_argument('--despues', type=int, default=19)
    ap.add_argument('--pegatinas', required=True)
    a = ap.parse_args()
    prs = Presentation(a.entrada)
    originales = len(prs.slides)
    modelo = prs.slides[a.modelo - 1]
    mapa = prs.slides[a.despues - 1]
    layout_mapa = mapa.slide_layout
    iconos = {sh.name: sh.image.blob for sh in mapa.shapes if sh.shape_type == 13}
    peg = Path(a.pegatinas)
    nuevas = 0
    for cat, titulo_mapa, icono, hips in CATEGORIAS:
        blob = iconos[icono]
        submapa(prs, layout_mapa, titulo_mapa, blob, hips, False, peg); nuevas += 1
        for (t, f, c, e, fu) in hips:
            clonar_hipotesis(prs, modelo, f'{cat}: {t}', f, c, e, fu); nuevas += 1
        submapa(prs, layout_mapa, titulo_mapa, blob, hips, True, peg); nuevas += 1
    # mover las nuevas detrás de la diapositiva «despues»
    lst = prs.slides._sldIdLst
    ids = list(lst)
    nuevos = ids[originales:]
    ancla = ids[a.despues - 1]
    for el in reversed(nuevos):
        lst.remove(el)
        ancla.addnext(el)
    prs.save(a.salida)
    print(f'✓ {nuevas} diapositivas nuevas insertadas tras la {a.despues} → {a.salida} ({len(prs.slides)} en total)')


main()
