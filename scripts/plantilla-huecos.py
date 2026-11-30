#!/usr/bin/env python3
"""Crea en cada diapositiva los huecos de imagen vacíos de su diseño («haz clic para insertar»).

pptxgenjs define los marcadores de imagen en los diseños, pero no los coloca en las diapositivas
si no se rellenan. Este paso los clona (vacíos) para que en PowerPoint baste con hacer clic en el
icono del hueco y elegir el meme o la imagen.

Uso:  ~/.venvs/casos/bin/python scripts/plantilla-huecos.py fichero.pptx [otro.pptx …]
"""
import sys

from pptx import Presentation
from pptx.enum.shapes import PP_PLACEHOLDER

for ruta in sys.argv[1:]:
    prs = Presentation(ruta)
    n = 0
    # pptxgenjs escribe los marcadores de imagen sin type: se marcan como type="pic"
    # (y sin texto guía propio, para que PowerPoint muestre su icono de «insertar imagen»).
    for layout in prs.slide_layouts:
        for lp in layout.placeholders:
            ph = lp._element.ph
            if ph is not None and ph.get('type') is None and int(ph.get('idx', '0')) < 4294967295:
                ph.set('type', 'pic')
                ph.attrib.pop('hasCustomPrompt', None)
    for slide in prs.slides:
        pics = {lp.placeholder_format.idx for lp in slide.slide_layout.placeholders
                if lp.placeholder_format.type == PP_PLACEHOLDER.PICTURE}
        # pptxgenjs ya coloca el marcador en la diapositiva, pero como objeto genérico con texto vacío:
        # se convierte en hueco de imagen vacío (sin cuadro de texto), que PowerPoint muestra con su icono.
        for ph in list(slide.placeholders):
            if ph.placeholder_format.idx in pics and ph.placeholder_format.type != PP_PLACEHOLDER.PICTURE:
                el = ph._element
                el.ph.set('type', 'pic')
                el.ph.attrib.pop('hasCustomPrompt', None)
                tx = el.find('{http://schemas.openxmlformats.org/presentationml/2006/main}txBody')
                if tx is not None:
                    el.remove(tx)
                n += 1
        presentes = {ph.placeholder_format.idx for ph in slide.placeholders}
        for lp in slide.slide_layout.placeholders:
            if lp.placeholder_format.type == PP_PLACEHOLDER.PICTURE and lp.placeholder_format.idx not in presentes:
                slide.shapes.clone_placeholder(lp)
                n += 1
    prs.save(ruta)
    print(f'✓ {n} huecos de imagen en {ruta}')
